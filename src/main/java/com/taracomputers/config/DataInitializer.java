package com.taracomputers.config;

import com.taracomputers.entity.Product;
import com.taracomputers.entity.Review;
import com.taracomputers.entity.User;
import com.taracomputers.repository.ProductRepository;
import com.taracomputers.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.Random;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private final Random random = new Random();

    @Override
    public void run(String... args) throws Exception {
        // Create admin user
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
        }

        // Initialize products only if database is empty
        if (productRepository.count() == 0) {
            initializeProducts();
        }
    }

    private void initializeProducts() {
        // Original 13 products
        initializeOriginalProducts();
        
        // Generate additional products to reach 100
        generateAdditionalProducts();
    }

    private void initializeOriginalProducts() {
        // Product 1: Dell Inspiron 14
        Product p1 = createProduct("Dell Inspiron 14", "Laptops", "Dell", "Business laptop", 54999.0, 4.3, true,
                "i5 12th Gen • 8GB • 512GB SSD",
                "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747489/pexels-photo-3747489.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747488/pexels-photo-3747488.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p1.getReviews().add(createReview(p1, "Rajesh Kumar", 4, LocalDate.of(2025, 10, 15), "Great laptop for office work. Battery life is impressive."));
        p1.getReviews().add(createReview(p1, "Priya Sharma", 5, LocalDate.of(2025, 11, 2), "Excellent performance and build quality. Worth every penny!"));
        p1.setDealType("WEEKLY");
        p1.setDiscountPercentage(10.0);
        productRepository.save(p1);

        // Product 2: HP Victus 16 Gaming
        Product p2 = createProduct("HP Victus 16 Gaming", "Laptops", "HP", "Gaming laptop", 89999.0, 4.5, true,
                "Ryzen 7 • RTX 4060 • 16GB RAM",
                "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747486/pexels-photo-3747486.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747487/pexels-photo-3747487.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p2.getReviews().add(createReview(p2, "Amit Patel", 5, LocalDate.of(2025, 9, 20), "Fantastic gaming performance. RTX 4060 runs all games smoothly."));
        p2.getReviews().add(createReview(p2, "Sneha Gupta", 4, LocalDate.of(2025, 10, 28), "Good value for money gaming laptop. Cooling could be better."));
        p2.setDealType("WEEKLY");
        p2.setDiscountPercentage(0.0);
        productRepository.save(p2);

        // Product 3: Lenovo IdeaPad Slim 3
        Product p3 = createProduct("Lenovo IdeaPad Slim 3", "Laptops", "Lenovo", "Business laptop", 47999.0, 4.1, false,
                "i3 12th Gen • 8GB • 512GB SSD",
                "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747484/pexels-photo-3747484.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747485/pexels-photo-3747485.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p3.getReviews().add(createReview(p3, "Vikram Singh", 4, LocalDate.of(2025, 8, 15), "Decent budget laptop for students. Good keyboard and display."));
        p3.setDealType("MONTHLY");
        p3.setDiscountPercentage(10.0);
        productRepository.save(p3);

        // Product 4: ASUS TUF Gaming F15
        Product p4 = createProduct("ASUS TUF Gaming F15", "Laptops", "ASUS", "Gaming laptop", 82999.0, 4.4, true,
                "i5 12th Gen • RTX 3050 • 16GB RAM",
                "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747482/pexels-photo-3747482.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747483/pexels-photo-3747483.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p4.getReviews().add(createReview(p4, "Rohan Mehta", 5, LocalDate.of(2025, 10, 5), "Solid gaming laptop with great build quality. Runs all modern games well."));
        p4.getReviews().add(createReview(p4, "Anjali Verma", 4, LocalDate.of(2025, 11, 12), "Good performance but a bit heavy for travel."));
        productRepository.save(p4);

        // Product 5: Custom Gaming PC
        Product p5 = createProduct("Custom Gaming PC – RTX 4060", "Computers", "Custom", "All-in-one", 89999.0, 4.6, true,
                "Ryzen 5 • 16GB • 1TB SSD",
                "https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747480/pexels-photo-3747480.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747481/pexels-photo-3747481.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p5.getReviews().add(createReview(p5, "Deepak Reddy", 5, LocalDate.of(2025, 9, 10), "Best custom PC I've ever owned. Performance is outstanding!"));
        p5.getReviews().add(createReview(p5, "Kavita Nair", 5, LocalDate.of(2025, 10, 22), "Tara Computers did an excellent job building this PC. Highly recommended!"));
        p5.setDealType("WEEKLY");
        p5.setDiscountPercentage(0.0);
        productRepository.save(p5);

        // Product 6: Business Desktop Bundle
        Product p6 = createProduct("Business Desktop Bundle", "Computers", "HP", "All-in-one", 52999.0, 4.0, true,
                "Core i5 • 8GB • 1TB HDD • 22\" Monitor",
                "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/907173/pexels-photo-907173.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747478/pexels-photo-3747478.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747479/pexels-photo-3747479.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p6.getReviews().add(createReview(p6, "Suresh Pillai", 4, LocalDate.of(2025, 8, 30), "Good bundle for office use. Setup was easy and quick."));
        p6.setDealType("MONTHLY");
        p6.setDiscountPercentage(0.0);
        productRepository.save(p6);

        // Product 7: TP-Link Archer AX10
        Product p7 = createProduct("TP-Link Archer AX10", "Routers", "TP-Link", "Wi-Fi router", 3499.0, 4.3, true,
                "Wi-Fi 6 • Dual-band",
                "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747476/pexels-photo-3747476.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p7.getReviews().add(createReview(p7, "Neha Joshi", 4, LocalDate.of(2025, 10, 18), "Excellent Wi-Fi coverage for my 2BHK apartment. Easy setup."));
        p7.getReviews().add(createReview(p7, "Manoj Tiwari", 5, LocalDate.of(2025, 11, 5), "Fast and reliable internet. Great value for money."));
        p7.setDealType("WEEKLY");
        p7.setDiscountPercentage(0.0);
        productRepository.save(p7);

        // Product 8: D-Link DIR-650IN
        Product p8 = createProduct("D-Link DIR-650IN", "Routers", "D-Link", "Wi-Fi router", 1799.0, 4.0, true,
                "300 Mbps • 4 Antennas",
                "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747474/pexels-photo-3747474.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p8.getReviews().add(createReview(p8, "Ritu Malhotra", 4, LocalDate.of(2025, 9, 12), "Budget-friendly router that gets the job done. Good for small homes."));
        productRepository.save(p8);

        // Product 9: Hikvision 4 Camera CCTV Kit
        Product p9 = createProduct("Hikvision 4 Camera CCTV Kit", "CCTV Cameras", "Hikvision", "CCTV kit", 18999.0, 4.4, true,
                "4 x 2MP Cameras + DVR + 1TB",
                "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747470/pexels-photo-3747470.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747471/pexels-photo-3747471.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p9.getReviews().add(createReview(p9, "Vijay Krishnan", 4, LocalDate.of(2025, 9, 5), "Reliable security system. Clear footage and easy to install."));
        p9.getReviews().add(createReview(p9, "Shalini Rao", 5, LocalDate.of(2025, 10, 17), "Great value CCTV kit. Remote viewing works perfectly."));
        p9.setDealType("WEEKLY");
        p9.setDiscountPercentage(0.0);
        productRepository.save(p9);

        // Product 10: Dahua 8 Channel CCTV Kit
        Product p10 = createProduct("Dahua 8 Channel CCTV Kit", "CCTV Cameras", "Dahua", "CCTV kit", 26999.0, 4.2, false,
                "8 x 2MP Cameras + DVR",
                "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p10.getReviews().add(createReview(p10, "Rakesh Menon", 4, LocalDate.of(2025, 8, 22), "Good for larger properties. Solid build quality."));
        productRepository.save(p10);

        // Product 11: Canon Pixma TR4720
        Product p11 = createProduct("Canon Pixma TR4720", "Printers", "Canon", "InkTank printer", 5756.0, 4.3, true,
                "All-in-One • Wi-Fi",
                "./assests/images/printers/canon_12.jpg",
                Arrays.asList(
                        "./assests/images/printers/canon_12.jpg",
                        "./assests/images/printers/canon_11.jpg"
                ));
        p11.getReviews().add(createReview(p11, "Meera Desai", 5, LocalDate.of(2025, 10, 30), "Cost-effective printing solution. Low running costs with refillable tanks."));
        p11.getReviews().add(createReview(p11, "Karan Shah", 4, LocalDate.of(2025, 11, 15), "Good print quality and wireless connectivity works well."));
        productRepository.save(p11);

        // Product 12: HP LaserJet Pro MFP
        Product p12 = createProduct("HP LaserJet Pro MFP", "Printers", "HP", "Laser printer", 21499.0, 4.1, true,
                "Mono Laser • Duplex",
                "https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747464/pexels-photo-3747464.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p12.getReviews().add(createReview(p12, "Anil Kumar", 4, LocalDate.of(2025, 9, 18), "Fast printing speed and reliable performance for office use."));
        productRepository.save(p12);

        // Product 13: Office Networking Bundle
        Product p13 = createProduct("Office Networking Bundle", "Routers", "Bundle", "Wi-Fi router", 11999.0, 4.2, true,
                "Router + Switch + Structured cabling",
                "https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList(
                        "https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800",
                        "https://images.pexels.com/photos/3747472/pexels-photo-3747472.jpeg?auto=compress&cs=tinysrgb&w=800"
                ));
        p13.getReviews().add(createReview(p13, "Arjun Bose", 5, LocalDate.of(2025, 10, 25), "Complete networking solution for our small office. Professional installation."));
        p13.setDealType("MONTHLY");
        p13.setDiscountPercentage(0.0);
        productRepository.save(p13);
    }

    private void generateAdditionalProducts() {
        String[] laptopBrands = {"Dell", "HP", "Lenovo", "ASUS", "Acer", "MSI", "Apple"};
        String[] laptopTypes = {"Business laptop", "Gaming laptop", "Ultrabook", "2-in-1"};
        String[] laptopSpecs = {"i5 11th Gen • 8GB • 256GB SSD", "i7 12th Gen • 16GB • 512GB SSD", 
                                "Ryzen 5 • 8GB • 512GB SSD", "i5 13th Gen • 16GB • 1TB SSD"};
        
        String[] computerBrands = {"HP", "Dell", "Lenovo", "Custom"};
        String[] routerBrands = {"TP-Link", "D-Link", "Netgear", "Linksys", "ASUS"};
        String[] cctvBrands = {"Hikvision", "Dahua", "CP Plus", "Samsung"};
        String[] printerBrands = {"HP", "Canon", "Epson", "Brother"};

        // Generate more laptops (target: ~30 total)
        for (int i = 14; i <= 30; i++) {
            String brand = laptopBrands[random.nextInt(laptopBrands.length)];
            String type = laptopTypes[random.nextInt(laptopTypes.length)];
            String spec = laptopSpecs[random.nextInt(laptopSpecs.length)];
            double price = 30000 + random.nextInt(100000);
            double rating = 3.5 + random.nextDouble() * 1.5;
            boolean inStock = random.nextBoolean();
            
            Product p = createProduct(
                brand + " Laptop Model " + i,
                "Laptops",
                brand,
                type,
                price,
                Math.round(rating * 10.0) / 10.0,
                inStock,
                spec,
                "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList("https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800")
            );
            productRepository.save(p);
        }

        // Generate more computers (target: ~20 total)
        for (int i = 6; i <= 20; i++) {
            String brand = computerBrands[random.nextInt(computerBrands.length)];
            double price = 40000 + random.nextInt(120000);
            double rating = 3.8 + random.nextDouble() * 1.2;
            boolean inStock = random.nextBoolean();
            
            Product p = createProduct(
                brand + " Desktop PC " + i,
                "Computers",
                brand,
                "All-in-one",
                price,
                Math.round(rating * 10.0) / 10.0,
                inStock,
                "Core i5/i7 • 8GB/16GB • 1TB HDD/SSD",
                "https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList("https://images.pexels.com/photos/907221/pexels-photo-907221.jpeg?auto=compress&cs=tinysrgb&w=800")
            );
            productRepository.save(p);
        }

        // Generate more routers (target: ~20 total)
        for (int i = 9; i <= 20; i++) {
            String brand = routerBrands[random.nextInt(routerBrands.length)];
            double price = 1500 + random.nextInt(15000);
            double rating = 3.5 + random.nextDouble() * 1.5;
            boolean inStock = random.nextBoolean();
            
            Product p = createProduct(
                brand + " Router Model " + i,
                "Routers",
                brand,
                "Wi-Fi router",
                price,
                Math.round(rating * 10.0) / 10.0,
                inStock,
                "Wi-Fi 5/6 • Dual/Tri-band",
                "https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList("https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800")
            );
            productRepository.save(p);
        }

        // Generate more CCTV cameras (target: ~15 total)
        for (int i = 11; i <= 15; i++) {
            String brand = cctvBrands[random.nextInt(cctvBrands.length)];
            int cameras = 4 + random.nextInt(8); // 4 to 12 cameras
            double price = 15000 + random.nextInt(50000);
            double rating = 4.0 + random.nextDouble() * 1.0;
            boolean inStock = random.nextBoolean();
            
            Product p = createProduct(
                brand + " " + cameras + " Camera CCTV Kit",
                "CCTV Cameras",
                brand,
                "CCTV kit",
                price,
                Math.round(rating * 10.0) / 10.0,
                inStock,
                cameras + " x 2MP Cameras + DVR",
                "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList("https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800")
            );
            productRepository.save(p);
        }

        // Generate more printers (target: ~15 total)
        for (int i = 13; i <= 15; i++) {
            String brand = printerBrands[random.nextInt(printerBrands.length)];
            String type = random.nextBoolean() ? "InkTank printer" : "Laser printer";
            double price = type.equals("Laser printer") ? 15000 + random.nextInt(30000) : 5000 + random.nextInt(15000);
            double rating = 3.8 + random.nextDouble() * 1.2;
            boolean inStock = random.nextBoolean();
            
            Product p = createProduct(
                brand + " Printer Model " + i,
                "Printers",
                brand,
                type,
                price,
                Math.round(rating * 10.0) / 10.0,
                inStock,
                "All-in-One • Wi-Fi",
                "https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800",
                Arrays.asList("https://images.pexels.com/photos/1918127/pexels-photo-1918127.jpeg?auto=compress&cs=tinysrgb&w=800")
            );
            productRepository.save(p);
        }
    }

    private Product createProduct(String name, String category, String brand, String type, Double price,
                                   Double rating, Boolean inStock, String meta, String image, java.util.List<String> images) {
        Product product = new Product();
        product.setName(name);
        product.setCategory(category);
        product.setBrand(brand);
        product.setType(type);
        product.setPrice(price);
        product.setRating(rating);
        product.setInStock(inStock);
        product.setMeta(meta);
        product.setImage(image);
        product.setImages(images);
        return product;
    }

    private Review createReview(Product product, String userName, Integer rating, LocalDate date, String comment) {
        Review review = new Review();
        review.setProduct(product);
        review.setUserName(userName);
        review.setRating(rating);
        review.setDate(date);
        review.setComment(comment);
        return review;
    }
}
