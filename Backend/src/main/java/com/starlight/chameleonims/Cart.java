package com.starlight.chameleonims;

import java.math.BigDecimal;
import java.util.Map;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "carts")
public class Cart {
 
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "cart_id")
    private String cartId;

    @Column(name = "user_id")
    private String userId;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "cart_items", columnDefinition = "jsonb")
    private Map<String, Integer> cartItems;

    @JsonFormat(shape = JsonFormat.Shape.STRING)
    @Column(name = "total")
    private BigDecimal total;

    public Cart () {}

    public Cart(String cartId, String userId, Map<String, Integer> cartItems, BigDecimal total) {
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

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

}
