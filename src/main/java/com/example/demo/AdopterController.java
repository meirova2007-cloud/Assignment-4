package com.example.demo;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/adopters")
public class AdopterController {
    @PostMapping
    public String registerAdopter(@RequestBody AdopterRequest req) {
        pet_adoption.addAdopter(req.getFullName(), req.getPhoneNumber());
        return "Adopter " + req.getFullName() + " registered in the system!";
    }
}
