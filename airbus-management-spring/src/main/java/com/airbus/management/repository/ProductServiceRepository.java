package com.airbus.management.repository;

import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BatchPreparedStatementSetter;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.airbus.management.model.Product;

@Repository
public class ProductServiceRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // ✅ GET ALL PRODUCTS
    public List<Product> getAllProducts() {

        return jdbcTemplate.query("SELECT * FROM Product", new RowMapper<Product>() {

            @Override
            public Product mapRow(ResultSet rs, int rowNum) throws SQLException {

                Product product = new Product();
                product.setProductId(rs.getString("productId"));
                product.setProductName(rs.getString("productName"));
                product.setProductDescription(rs.getString("productDescription"));
                product.setProductCategory(rs.getString("productCategory"));
                product.setUnits(rs.getInt("units"));

                return product;
            }
        });
    }

    // ✅ GET PRODUCTS BY CATEGORY
    public List<Product> getProductsByCategory(String categoryName) {

        String query = "SELECT * FROM Product WHERE LOWER(productCategory)=?";

        return jdbcTemplate.query(query, new Object[]{categoryName.toLowerCase()}, new RowMapper<Product>() {

            @Override
            public Product mapRow(ResultSet rs, int rowNum) throws SQLException {

                Product product = new Product();
                product.setProductId(rs.getString("productId"));
                product.setProductName(rs.getString("productName"));
                product.setProductDescription(rs.getString("productDescription"));
                product.setProductCategory(rs.getString("productCategory"));
                product.setUnits(rs.getInt("units"));

                return product;
            }
        });
    }

    // ✅ ADD PRODUCT
    public void addProduct(Product productDetails) {

        String INSERT_STATEMENT = "INSERT INTO Product(productId,productName,productDescription,productCategory,units) VALUES (?,?,?,?,?)";

        jdbcTemplate.update(INSERT_STATEMENT,
                productDetails.getProductId(),
                productDetails.getProductName(),
                productDetails.getProductDescription(),
                productDetails.getProductCategory(),
                productDetails.getUnits());
    }

    // ✅ UPDATE PRODUCT
    public int updateProduct(Product productDetails, String productId) {

        String query = "UPDATE Product SET productName=?, productDescription=?, productCategory=?, units=? WHERE productId=?";

        return jdbcTemplate.update(query,
                productDetails.getProductName(),
                productDetails.getProductDescription(),
                productDetails.getProductCategory(),
                productDetails.getUnits(),
                productId);
    }

    // ✅ DELETE PRODUCT
    public int deleteProduct(String productId) {

        String query = "DELETE FROM Product WHERE productId=?";

        return jdbcTemplate.update(query, productId);
    }

    // 🔥🔥 LOGIN FIX METHOD (MOST IMPORTANT)
    public String fetchPasswordForUserName(String userName) {

        try {
            String query = "SELECT password FROM users WHERE username = ?";
            return jdbcTemplate.queryForObject(query, new Object[]{userName}, String.class);

        } catch (Exception e) {
            System.out.println("❌ USER NOT FOUND: " + e.getMessage());
            return null;
        }
    }
}