package com.starlight.chameleonims.DTOS;

public class CartItem {

    private String costumeId;

    private Integer quantity;

    public CartItem(String costumeId, Integer quantity) {
        this.costumeId = costumeId;
        this.quantity = quantity;
    }

    public String getCostumeId() {
        return costumeId;
    }

    public void setCostumeId(String costumeId) {
        this.costumeId = costumeId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
    
}
