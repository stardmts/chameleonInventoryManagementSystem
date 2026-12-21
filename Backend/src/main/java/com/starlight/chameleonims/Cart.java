package com.starlight.chameleonims;

import java.util.Map;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "carts")
public class Cart {
 
    @Id
    @Column(name = "cart_id")
    private String cartId;

    @Column(name = "user_id")
    private String userId;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "cart_items", columnDefinition = "jsonb")
    private Map<String, Integer> cartItems;

    @Column(name = "total")
    private Integer total;

    public Cart(String cartId, String userId, Map<String, Integer> cartItems, Integer total) {
        this.cartId = cartId;
        this.userId = userId;
        this.cartItems = cartItems;
        this.total = total;
    }

    public String getCartId() {
        return cartId;
    }

    public void setCardId(String cartId) {
        this.cartId = cartId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public Map<String, Integer> getCartItems() {
        return cartItems;
    }

    public void setCartItems(Map<String, Integer> cartItems) {
        this.cartItems = cartItems;
    }

    public Integer getTotal() {
        return total;
    }

    public void setTotal(Integer total) {
        this.total = total;
    }

}
