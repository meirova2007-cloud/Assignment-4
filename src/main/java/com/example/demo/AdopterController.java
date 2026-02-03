package com.example.demo;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/adopters")
public class AdopterController {
    @PostMapping
    public String registerAdopter(@RequestBody Adopter adopter) {
        pet_adoption.addAdopter(adopter.getFullName(), adopter.getPhoneNumber());
        return "Adopter " + adopter.getFullName() + " registered in the system!";
    }
}
