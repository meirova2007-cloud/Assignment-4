package com.example.demo;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/petsh")
public class petController {
    @GetMapping
    public List<Pet> getAllPets() {
        return pet_adoption.getAllPets();
    }
    @PostMapping
    public String addPet(@RequestBody Pet pet, @RequestParam int shelterId) {
        try {
            pet_adoption.addPet(
                    pet.getName(),
                    pet.getSpecies(),
                    pet.getAge(),
                    shelterId,
                    pet.getDescription()
            );
            return "Pet " + pet.getName() + " successfully added with description!";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
    @PutMapping("/{id}")
    public String updatePet(@PathVariable int id, @RequestBody Pet pet) {
        try {
            pet_adoption.updatePetFull(id, pet.getAge(), pet.getDescription());
            return "Pet with ID " + id + " successfully updated!";
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }
    @DeleteMapping("/{id}")
    public String deletePet(@PathVariable int id) {
        pet_adoption.deletePet(id);
        return "Pet with ID" + id + " deleted.";
    }
}
