package com.example.demo;
import java.util.ArrayList;
import java.util.List;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
public class pet_adoption {
    public static void addPet(String name, String species, int age, int shelterId, String description) {
        try (Connection conn = Db.getConnection();
             PreparedStatement ps = conn.prepareStatement(
                     "INSERT INTO pet (name, species, age, shelter_id, description) VALUES (?, ?, ?, ?, ?)")) {
            ps.setString(1, name);
            ps.setString(2, species);
            ps.setInt(3, age);
            ps.setInt(4, shelterId);
            ps.setString(5, description);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
    public static List<Pet> getAllPets() {
        List<Pet> pets = new ArrayList<>();
        try (Connection conn = Db.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery("SELECT * FROM pet")) {
            while (rs.next()) {
                Pet pet = new Pet(
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("species"),
                        rs.getInt("age"),
                        rs.getString("description"),
                        rs.getBoolean("adopted")
                );
                pets.add(pet);
            }
        } catch (Exception e) { e.printStackTrace(); }
        return pets;
    }
    public static void addAdopter(String fullName, String phone) {
        try (Connection conn = Db.getConnection();
             PreparedStatement ps = conn.prepareStatement(
                     "INSERT INTO adopter (full_name, phone) VALUES (?, ?)")) {
            ps.setString(1, fullName);
            ps.setString(2, phone);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
    public static void updatePetFull(int id, int newAge, String newDescription) {
        try (Connection conn = Db.getConnection();
             PreparedStatement ps = conn.prepareStatement(
                     "UPDATE pet SET age = ?, description = ? WHERE id = ?")) {
            ps.setInt(1, newAge);
            ps.setString(2, newDescription);
            ps.setInt(3, id);
            ps.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public static void deletePet(int id) {
        try (Connection conn = Db.getConnection();
             PreparedStatement ps = conn.prepareStatement("DELETE FROM pet WHERE id = ?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}
