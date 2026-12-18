package com.starlight.chameleonims.DTOS;

import com.starlight.chameleonims.ENUMS.CostumeSize;

public class CostumeAvailability {

    private String costumeId;

    private CostumeSize size;

    private Integer quantity;

    public CostumeAvailability () {}

    public CostumeAvailability(String costumeId, CostumeSize size, Integer quantity) {
        this.costumeId = costumeId;
        this.size = size;
        this.quantity = quantity;
    }

    public String getCostumeId() {
        return costumeId;
    }

    public void setCostumeId(String costumeId) {
        this.costumeId = costumeId;
    }

    public CostumeSize getSize() {
        return size;
    }

    public void setSize(CostumeSize size) {
        this.size = size;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}