package com.starlight.chameleonims.CONTROLLERS;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.Cart;
import com.starlight.chameleonims.Costume;
import com.starlight.chameleonims.DTOS.CartItem;
import com.starlight.chameleonims.REPOSITORIES.CartRepository;
import com.starlight.chameleonims.REPOSITORIES.CostumeRepository;
import com.starlight.chameleonims.REPOSITORIES.UserRepository;
import com.starlight.chameleonims.User;
import com.stripe.StripeClient;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;


@RestController
@RequestMapping("/api/Carts")
public class CartController {
    
    private final CartRepository cartRepository;

    private final CostumeRepository costumeRepository;

    private final UserRepository userRepository;

    private final StripeClient stripeClient;

    public CartController(CartRepository cartRepository, CostumeRepository costumeRepository, UserRepository userRepository, @Value("${stripe.secret-key}") String stripeKey) {
        this.cartRepository = cartRepository;
        this.costumeRepository = costumeRepository;
        this.userRepository = userRepository;
        this.stripeClient = new StripeClient(stripeKey);
    }

    @GetMapping("/User")
    public Cart getCartByUserId(Authentication authentication) {

        String userEmail = authentication.getName();

        User user = userRepository.findByUserEmail(userEmail).orElse(null);

        if (user == null) return null;

        String userId = user.getUserId();

        return cartRepository.findByUserId(userId);

    }

    @PatchMapping("/addItem")
    public ResponseEntity<?> addToCart(Authentication authentication, @RequestBody CartItem cartItem) {

        String userEmail = authentication.getName();

        User user = userRepository.findByUserEmail(userEmail).orElse(null);

        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        String userId = user.getUserId();

        if (userId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not provided");

        if (cartItem.getCostumeId() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume not provided");

        if (cartItem.getQuantity() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Quantity not provided");

        Cart cart = cartRepository.findByUserId(userId);

        if (cart == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart doesn't exist");

        Costume costumeToAdd = costumeRepository.findById(cartItem.getCostumeId()).orElse(null);

        if (costumeToAdd == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume doesnt exist");

        Map<String, Integer> cartItems = cart.getCartItems();

        if (cartItems.containsKey(cartItem.getCostumeId())) {

            Integer oldQuantity = cartItems.get(cartItem.getCostumeId());

            Integer newQuantity = oldQuantity + (cartItem.getQuantity());

            cartItems.put(cartItem.getCostumeId(), newQuantity);

            cart.setCartItems(cartItems);

            BigDecimal addToTotal = (costumeToAdd.getCost()).multiply(new BigDecimal(cartItem.getQuantity()));

            BigDecimal newTotal = (cart.getTotal()).add(addToTotal);

            cart.setTotal(newTotal);

            cartRepository.save(cart);

            return ResponseEntity.ok("Item added to cart");

        }
        
        cartItems.put(cartItem.getCostumeId(), cartItem.getQuantity());

        cart.setCartItems(cartItems);

        BigDecimal addToTotal = (costumeToAdd.getCost()).multiply(new BigDecimal(cartItem.getQuantity()));

        BigDecimal newTotal = (cart.getTotal()).add(addToTotal);

        cart.setTotal(newTotal);

        cartRepository.save(cart);

        return ResponseEntity.ok("Item added to cart");

    }

    @PatchMapping("/removeItem")
    public ResponseEntity<?> removeFromCart(Authentication authentication, @RequestBody CartItem cartItem) {

        String userEmail = authentication.getName();

        User user = userRepository.findByUserEmail(userEmail).orElse(null);

        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        String userId = user.getUserId();

        if (userId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not provided");

        if (cartItem.getCostumeId() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume not provided");

        if (cartItem.getQuantity() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Quantity not provided");

        Cart cart = cartRepository.findByUserId(userId);

        if (cart == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart doesn't exist");

        Costume costumeToRemove = costumeRepository.findById(cartItem.getCostumeId()).orElse(null);

        if (costumeToRemove == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume doesnt exist");

        Map<String, Integer> cartItems = cart.getCartItems();

        if (cartItems.containsKey(cartItem.getCostumeId())) {

            cartItems.remove(cartItem.getCostumeId());

            cart.setCartItems(cartItems);
            
            BigDecimal removeFromTotal = (costumeToRemove.getCost()).multiply(new BigDecimal(cartItem.getQuantity()));

            BigDecimal newTotal = (cart.getTotal()).subtract(removeFromTotal);

            cart.setTotal(newTotal);

            cartRepository.save(cart);

            return ResponseEntity.ok("Item removed from cart");

        }

        return ResponseEntity.ok("Unable to remove from cart");

    }

    @PatchMapping("/updateItem")
    public ResponseEntity<?> updateCartItem(Authentication authentication, @RequestBody CartItem cartItem) {

        String userEmail = authentication.getName();

        User user = userRepository.findByUserEmail(userEmail).orElse(null);

        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        String userId = user.getUserId();

        if (userId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not provided");

        if (cartItem.getCostumeId() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume not provided");

        if (cartItem.getQuantity() == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Quantity not provided");

        if (cartItem.getQuantity() <= 0) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Quantity not valid");

        Cart cart = cartRepository.findByUserId(userId);

        if (cart == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart doesn't exist");

        Costume costumeToUpdate = costumeRepository.findById(cartItem.getCostumeId()).orElse(null);

        if (costumeToUpdate == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Costume doesnt exist");

        Map<String, Integer> cartItems = cart.getCartItems();

        if (cartItems.containsKey(cartItem.getCostumeId())) {

            BigDecimal addToTotal = (costumeToUpdate.getCost()).multiply(new BigDecimal(cartItem.getQuantity()));

            BigDecimal removeFromTotal = (costumeToUpdate.getCost()).multiply(new BigDecimal(cartItems.get(cartItem.getCostumeId())));

            BigDecimal newTotal = (cart.getTotal()).subtract(removeFromTotal).add(addToTotal);

            cart.setTotal(newTotal);

            cartItems.put(cartItem.getCostumeId(), cartItem.getQuantity());

            cart.setCartItems(cartItems);

            cartRepository.save(cart);

            return ResponseEntity.ok("Item updated in cart");

        }

        return ResponseEntity.ok("Unable to update cart item");

    }

    @GetMapping("/Checkout")
    public ResponseEntity<?> getMethodName(Authentication authentication) throws StripeException {
        
        String userEmail = authentication.getName();

        User user = userRepository.findByUserEmail(userEmail).orElse(null);

        if (user == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");

        String userId = user.getUserId();

        if (userId == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not provided");

        Cart cart = cartRepository.findByUserId(userId);

        if (cart == null) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart doesn't exist");

        Map<String, Integer> cartItems = cart.getCartItems();

        if (cartItems.isEmpty()) return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Cart is empty");

        SessionCreateParams.Builder builder = SessionCreateParams.builder().setMode(SessionCreateParams.Mode.PAYMENT).setSuccessUrl("http://192.168.1.225:3000").setClientReferenceId(userId);

        for (Map.Entry<String, Integer> entry : cart.getCartItems().entrySet()) {
            
            Costume costume = costumeRepository.findById(entry.getKey()).orElse(null);

            if (costume == null) return ResponseEntity.badRequest().body("Costume does not exist");

            builder.addLineItem(SessionCreateParams.LineItem.builder()
                .setQuantity(entry.getValue().longValue())
                .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                    .setCurrency("gbp")
                    .setUnitAmount(costume.getCost().movePointRight(2).setScale(0, RoundingMode.HALF_UP).longValueExact())
                    .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                        .setName(costume.getName())
                        .putMetadata("costume_id", entry.getKey())
                        .build())
                    .build())
                .build());     
        }

        Session session = stripeClient.v1().checkout().sessions().create(builder.build());
        
        return ResponseEntity.ok(Map.of("url", session.getUrl()));

    }
    
}
