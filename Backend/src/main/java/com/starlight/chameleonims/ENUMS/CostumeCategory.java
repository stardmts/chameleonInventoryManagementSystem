package com.starlight.chameleonims.ENUMS;

public enum CostumeCategory {

    COMMERCIAL("Commercial"),

    JAZZ_AND_TAP("Jazz and Tap"),

    TUTUS("Tutus"),

    BALLET("Ballet"),

    CONTEMPORARY("Contemporary"),

    LYRICAL("Lyrical"),

    UNITARDS_AND_CATSUITS("Unitards and Catsuits"),

    SKIRTS("Skirts"),

    DRESSES("Dresses"),

    FILM_AND_MUSICALS("Film & Musicals"),

    THEME_NOVELTY("Theme / Novelty"),

    ANIMALS("Animals"),

    BASICS("Basics");    

    private final String displayLabel;

    private CostumeCategory(String displayLabel) {
        this.displayLabel = displayLabel;
    }

    public String getDisplayLabel() {
        return this.displayLabel;
    }
}