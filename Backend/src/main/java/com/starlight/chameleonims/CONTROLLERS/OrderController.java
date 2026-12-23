package com.starlight.chameleonims.CONTROLLERS;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.starlight.chameleonims.ENUMS.LoanStatus;
import com.starlight.chameleonims.ENUMS.OrderStatus;
import com.starlight.chameleonims.Loan;
import com.starlight.chameleonims.Order;
import com.starlight.chameleonims.REPOSITORIES.LoanRepository;
import com.starlight.chameleonims.REPOSITORIES.OrderRepository;
import com.starlight.chameleonims.SERVICES.TransactionService;

@RestController
@RequestMapping("/api/Orders")
public class OrderController {

    private final TransactionService transactionService;

    private final OrderRepository orderRepository;

    private final LoanRepository loanRepository;

    public OrderController(OrderRepository orderRepository, LoanRepository loanRepository, TransactionService transactionService) {
        this.orderRepository = orderRepository;
        this.loanRepository = loanRepository;
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Order> getAllOrders() 
    {
        return orderRepository.findAllByOrderByOrderIdAsc();
    }

    @GetMapping("/{orderId}")
    public Order getAllOrders(@PathVariable String orderId) 
    {
        return orderRepository.findById(orderId).orElse(null);
    }
    
    @DeleteMapping("/Delete/{orderId}")
    public ResponseEntity<?> deleteOrderById(Authentication authentication, @PathVariable String orderId)
    {
        if (!orderRepository.existsById(orderId)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
        }

        List<Loan> loans = loanRepository.findByOrderId(orderId);

        orderRepository.deleteById(orderId);

        for (int i = 0; i < loans.size(); i++) {
            loanRepository.deleteById(loans.get(i).getLoanId());
        }
        
        transactionService.createTransaction(authentication, "Order: " + orderId + " has been deleted along with all loans.");

        return ResponseEntity.ok("Order succesfully deleted");
    }

    @PostMapping("/AddOrder")
    public Order createOrder(Authentication authentication, @RequestBody Order order) 
    {
        transactionService.createTransaction(authentication, "Order: " + order.getOrderId() + " has been created.");

        return orderRepository.save(order);
    }

    @PatchMapping("/Update/{orderId}")
    public ResponseEntity<?> updateOrderById(Authentication authentication, @PathVariable String orderId, @RequestBody Order incomingUpdates)
    {
        Order toUpdate = orderRepository.findById(orderId).orElseThrow(() -> new RuntimeException("Order not found"));

        if (incomingUpdates.getOrderId() != null) toUpdate.setOrderId(incomingUpdates.getOrderId());
        if (incomingUpdates.getUserEmailAddress() != null) toUpdate.setUserEmailAddress(incomingUpdates.getUserEmailAddress());
        if (incomingUpdates.getStartDate() != null) toUpdate.setStartDate(incomingUpdates.getStartDate());
        if (incomingUpdates.getEndDate() != null) toUpdate.setEndDate(incomingUpdates.getEndDate());
        if (incomingUpdates.getStatus() != null) toUpdate.setStatus(incomingUpdates.getStatus());
        
        orderRepository.save(toUpdate);

        transactionService.createTransaction(authentication, "Order: " + orderId + " has been updated.");

        List<Loan> loans = loanRepository.findByOrderId(orderId);

        
        if (toUpdate.getStatus().equals(OrderStatus.IN_TRANSIT)) {
            for (Loan loan : loans) {
                loan.setStatus(LoanStatus.IN_TRANSIT);
                loanRepository.save(loan);
            }
        }
        else if (toUpdate.getStatus().equals(OrderStatus.OUT_ON_HIRE)) {
            for (Loan loan : loans) {
                loan.setStatus(LoanStatus.OUT_ON_HIRE);
                loanRepository.save(loan);
            }
        }
        else if (toUpdate.getStatus().equals(OrderStatus.RETURNED)) {
            for (Loan loan : loans) {
                loan.setStatus(LoanStatus.READY_TO_RETURN);
                loanRepository.save(loan);
            }
        }
        else if (toUpdate.getStatus().equals(OrderStatus.COMPLETED)) {
            loanRepository.deleteAllInBatch(loans);
            orderRepository.delete(toUpdate);
        }

        return ResponseEntity.ok("Order updated successfully");
    }

    @GetMapping("/Search/{searchString}")
    public List<Order> getOrdersBySearch(@PathVariable String searchString) 
    {
        return orderRepository.findAll().stream().filter(order -> ((order.getOrderId().contains(searchString)) || (order.getUserEmailAddress().contains(searchString)))).toList();
    }
    
}