package com.starlight.chameleonims.DTOS;

import java.math.BigDecimal;

import com.starlight.chameleonims.ENUMS.CostumeSize;

public class CostumeAvailability {

    private String costumeId;

    private CostumeSize size;

    private Integer quantity;

    private BigDecimal cost;

    public CostumeAvailability () {}

    public CostumeAvailability(String costumeId, CostumeSize size, Integer quantity, BigDecimal cost) {
        this.costumeId = costumeId;
        this.size = size;
        this.quantity = quantity;
        this.cost = cost;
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

    public BigDecimal getCost() {
        return cost;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }
}