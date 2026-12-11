package com.ieselrincon.jvr.Helpet.dto;

import com.ieselrincon.jvr.Helpet.entities.Petlist;
import jakarta.validation.constraints.NotNull;

public class PetlistDto extends Petlist {
    public record petlistPayload(
            @NotNull(message="The list's ID cannot be empty.")
            Integer id
    ){}
}
