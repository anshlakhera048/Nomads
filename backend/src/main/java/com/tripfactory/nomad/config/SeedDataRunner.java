package com.tripfactory.nomad.config;

import java.util.List;
import org.springframework.lang.NonNull;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.tripfactory.nomad.domain.entity.Place;
import com.tripfactory.nomad.domain.entity.User;
import com.tripfactory.nomad.domain.entity.Vehicle;
import com.tripfactory.nomad.domain.enums.AvailabilityStatus;
import com.tripfactory.nomad.domain.enums.InterestType;
import com.tripfactory.nomad.domain.enums.TravelPreference;
import com.tripfactory.nomad.domain.enums.UserRole;
import com.tripfactory.nomad.domain.enums.VehicleType;
import com.tripfactory.nomad.repository.PlaceRepository;
import com.tripfactory.nomad.repository.UserRepository;
import com.tripfactory.nomad.repository.VehicleRepository;
import com.tripfactory.nomad.repository.WeekendPlanRepository;
import com.tripfactory.nomad.service.WeekendPlanService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@RequiredArgsConstructor
@Slf4j
public class SeedDataRunner implements CommandLineRunner {

    @Value("${nomad.seed-data:false}")
    private boolean seedData;

    private final PlaceRepository placeRepository;
    private final VehicleRepository vehicleRepository;
    private final WeekendPlanRepository weekendPlanRepository;
    private final WeekendPlanService weekendPlanService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Always enforce admin creation
        createAdminUserIfMissing();

        if (!seedData) {
            return;
        }

        if (placeRepository.count() == 0) {
            placeRepository.saveAll(buildPlaces());
        }

        if (vehicleRepository.count() == 0) {
            vehicleRepository.saveAll(buildVehicles());
        }

        // Seed weekend plans only if none exist
        if (weekendPlanRepository.count() == 0) {
            weekendPlanService.seedWeekendPlans();
        }
    }

    private void createAdminUserIfMissing() {
        String adminEmail = "admin@nomad.com";
        userRepository.findByEmail(adminEmail).ifPresentOrElse(
                user -> {
                    if (user.getRole() != UserRole.ADMIN) {
                        log.info("Updating existing user {} to ADMIN role", adminEmail);
                        user.setRole(UserRole.ADMIN);
                        userRepository.save(user);
                    }
                },
                () -> {
                    log.info("Creating default admin user: {}", adminEmail);
                    User admin = new User();
                    admin.setName("Nomad Admin");
                    admin.setEmail(adminEmail);
                    admin.setPhoneNumber("9999999999");
                    admin.setCity("Bengaluru");
                    admin.setLatitude(12.9716);
                    admin.setLongitude(77.5946);
                    admin.setInterestType(InterestType.ADVENTURE);
                    admin.setTravelPreference(TravelPreference.SOLO);
                    admin.setPasswordHash(passwordEncoder.encode("admin123"));
                    admin.setRole(UserRole.ADMIN);

                    userRepository.save(admin);
                    log.info("Admin user created successfully.");
                });
    }

    private List<Place> buildPlaces() {
        return List.of(
                // Bengaluru - EXPANDED
                createPlace("Lalbagh Botanical Garden", "Bengaluru", 12.9507, 77.5848, InterestType.NATURE, 4.6),
                createPlace("Cubbon Park", "Bengaluru", 12.9763, 77.5929, InterestType.NATURE, 4.5),
                createPlace("Bannerghatta National Park", "Bengaluru", 12.8006, 77.5794, InterestType.NATURE, 4.4),
                createPlace("Nandi Hills", "Bengaluru", 13.3701, 77.6870, InterestType.NATURE, 4.5),
                createPlace("Bangalore Palace", "Bengaluru", 12.9987, 77.5921, InterestType.CULTURE, 4.3),
                createPlace("ISKCON Temple", "Bengaluru", 13.0099, 77.5511, InterestType.CULTURE, 4.5),
                createPlace("Vidhana Soudha", "Bengaluru", 12.9799, 77.5907, InterestType.CULTURE, 4.3),
                createPlace("Tipu Sultan's Summer Palace", "Bengaluru", 12.9591, 77.5740, InterestType.CULTURE, 4.2),
                createPlace("VV Puram Food Street", "Bengaluru", 12.9453, 77.5741, InterestType.FOOD, 4.4),
                createPlace("Toit Brewery", "Bengaluru", 12.9735, 77.6199, InterestType.FOOD, 4.5),
                createPlace("MTR 1924", "Bengaluru", 12.9575, 77.5719, InterestType.FOOD, 4.6),
                createPlace("Koshy's Restaurant", "Bengaluru", 12.9746, 77.5935, InterestType.FOOD, 4.3),
                createPlace("Wonderla Amusement Park", "Bengaluru", 12.8347, 77.3956, InterestType.ADVENTURE, 4.6),
                createPlace("Snow City", "Bengaluru", 13.0067, 77.5906, InterestType.ADVENTURE, 4.2),
                createPlace("Jungle Lodges", "Bengaluru", 12.9141, 77.5788, InterestType.ADVENTURE, 4.4),
                createPlace("Go Karting Bangalore", "Bengaluru", 12.9347, 77.6053, InterestType.ADVENTURE, 4.3),
                createPlace("Commercial Street", "Bengaluru", 12.9762, 77.6033, InterestType.SHOPPING, 4.2),
                createPlace("Brigade Road", "Bengaluru", 12.9716, 77.6092, InterestType.SHOPPING, 4.3),
                createPlace("Chickpet Market", "Bengaluru", 12.9635, 77.5795, InterestType.SHOPPING, 4.1),
                createPlace("UB City Mall", "Bengaluru", 12.9719, 77.5978, InterestType.SHOPPING, 4.4),
                createPlace("Indiranagar 100 Feet Road", "Bengaluru", 12.9784, 77.6408, InterestType.NIGHTLIFE, 4.4),
                createPlace("Church Street", "Bengaluru", 12.9752, 77.6029, InterestType.NIGHTLIFE, 4.3),
                createPlace("Koramangala Pubs", "Bengaluru", 12.9352, 77.6245, InterestType.NIGHTLIFE, 4.5),
                createPlace("MG Road Nightlife", "Bengaluru", 12.9753, 77.6063, InterestType.NIGHTLIFE, 4.2),
                createPlace("Ulsoor Lake", "Bengaluru", 12.9836, 77.6191, InterestType.RELAXATION, 4.2),
                createPlace("Sankey Tank", "Bengaluru", 13.0037, 77.5791, InterestType.RELAXATION, 4.3),
                createPlace("Lumbini Gardens", "Bengaluru", 12.9546, 77.5392, InterestType.RELAXATION, 4.1),

                // Mumbai - EXPANDED
                createPlace("Marine Drive", "Mumbai", 18.9440, 72.8238, InterestType.RELAXATION, 4.7),
                createPlace("Chowpatty Beach", "Mumbai", 18.9547, 72.8133, InterestType.NATURE, 4.2),
                createPlace("Juhu Beach", "Mumbai", 19.0975, 72.8268, InterestType.NATURE, 4.3),
                createPlace("Sanjay Gandhi National Park", "Mumbai", 19.2147, 72.9106, InterestType.NATURE, 4.5),
                createPlace("Gateway of India", "Mumbai", 18.9218, 72.8347, InterestType.CULTURE, 4.6),
                createPlace("Elephanta Caves", "Mumbai", 18.9632, 72.9314, InterestType.CULTURE, 4.6),
                createPlace("Siddhivinayak Temple", "Mumbai", 19.0172, 72.8306, InterestType.CULTURE, 4.5),
                createPlace("Haji Ali Dargah", "Mumbai", 18.9826, 72.8089, InterestType.CULTURE, 4.4),
                createPlace("Mohammed Ali Road", "Mumbai", 18.9576, 72.8319, InterestType.FOOD, 4.5),
                createPlace("Bademiya", "Mumbai", 18.9210, 72.8330, InterestType.FOOD, 4.4),
                createPlace("Leopold Cafe", "Mumbai", 18.9223, 72.8331, InterestType.FOOD, 4.3),
                createPlace("Britannia & Co.", "Mumbai", 18.9425, 72.8299, InterestType.FOOD, 4.4),
                createPlace("Imagica Theme Park", "Mumbai", 18.5862, 73.3293, InterestType.ADVENTURE, 4.5),
                createPlace("EsselWorld", "Mumbai", 19.2079, 72.8908, InterestType.ADVENTURE, 4.3),
                createPlace("Della Adventure Park", "Mumbai", 18.8066, 73.3880, InterestType.ADVENTURE, 4.4),
                createPlace("Colaba Causeway", "Mumbai", 18.9220, 72.8327, InterestType.SHOPPING, 4.4),
                createPlace("Crawford Market", "Mumbai", 18.9497, 72.8342, InterestType.SHOPPING, 4.1),
                createPlace("Linking Road", "Mumbai", 19.0599, 72.8290, InterestType.SHOPPING, 4.3),
                createPlace("Phoenix Mall", "Mumbai", 19.0880, 72.8873, InterestType.SHOPPING, 4.4),
                createPlace("Bandra Bandstand", "Mumbai", 19.0466, 72.8205, InterestType.NIGHTLIFE, 4.3),
                createPlace("Lower Parel Nightlife", "Mumbai", 18.9941, 72.8303, InterestType.NIGHTLIFE, 4.4),
                createPlace("Juhu Circle", "Mumbai", 19.1075, 72.8263, InterestType.NIGHTLIFE, 4.2),
                createPlace("Worli Sea Face", "Mumbai", 19.0088, 72.8166, InterestType.RELAXATION, 4.4),

                // Delhi - EXPANDED  
                createPlace("India Gate", "Delhi", 28.6129, 77.2295, InterestType.CULTURE, 4.6),
                createPlace("Qutub Minar", "Delhi", 28.5244, 77.1855, InterestType.CULTURE, 4.5),
                createPlace("Red Fort", "Delhi", 28.6562, 77.2410, InterestType.CULTURE, 4.7),
                createPlace("Akshardham", "Delhi", 28.6127, 77.2773, InterestType.CULTURE, 4.6),
                createPlace("Humayun's Tomb", "Delhi", 28.5933, 77.2502, InterestType.CULTURE, 4.5),
                createPlace("Lotus Temple", "Delhi", 28.5535, 77.2588, InterestType.CULTURE, 4.4),
                createPlace("Lodhi Garden", "Delhi", 28.5933, 77.2197, InterestType.NATURE, 4.4),
                createPlace("Garden of Five Senses", "Delhi", 28.5172, 77.2042, InterestType.NATURE, 4.3),
                createPlace("Chandni Chowk", "Delhi", 28.6506, 77.2303, InterestType.FOOD, 4.2),
                createPlace("Paranthe Wali Gali", "Delhi", 28.6507, 77.2291, InterestType.FOOD, 4.4),
                createPlace("Karim's", "Delhi", 28.6509, 77.2414, InterestType.FOOD, 4.5),
                createPlace("Sarojini Nagar Market", "Delhi", 28.5756, 77.1961, InterestType.SHOPPING, 4.3),
                createPlace("Connaught Place", "Delhi", 28.6304, 77.2177, InterestType.SHOPPING, 4.3),
                createPlace("Dilli Haat", "Delhi", 28.5494, 77.2162, InterestType.SHOPPING, 4.2),
                createPlace("Hauz Khas Village", "Delhi", 28.5530, 77.1949, InterestType.NIGHTLIFE, 4.3),
                createPlace("Cyber Hub Gurgaon", "Delhi", 28.4943, 77.0889, InterestType.NIGHTLIFE, 4.4),
                createPlace("Nehru Place", "Delhi", 28.5494, 77.2509, InterestType.SHOPPING, 4.1),
                createPlace("Worlds of Wonder", "Delhi", 28.6716, 77.4377, InterestType.ADVENTURE, 4.3),
                createPlace("Adventure Island", "Delhi", 28.6719, 77.2172, InterestType.ADVENTURE, 4.2),

                // Hyderabad - EXPANDED
                createPlace("Charminar", "Hyderabad", 17.3616, 78.4747, InterestType.CULTURE, 4.7),
                createPlace("Golconda Fort", "Hyderabad", 17.3833, 78.4011, InterestType.CULTURE, 4.6),
                createPlace("Salar Jung Museum", "Hyderabad", 17.3714, 78.4804, InterestType.CULTURE, 4.5),
                createPlace("Birla Mandir", "Hyderabad", 17.4063, 78.4691, InterestType.CULTURE, 4.4),
                createPlace("Ramoji Film City", "Hyderabad", 17.2236, 78.6619, InterestType.ADVENTURE, 4.5),
                createPlace("Wonderla Hyderabad", "Hyderabad", 17.3046, 78.1451, InterestType.ADVENTURE, 4.4),
                createPlace("Hussain Sagar Lake", "Hyderabad", 17.4239, 78.4739, InterestType.RELAXATION, 4.4),
                createPlace("Durgam Cheruvu", "Hyderabad", 17.4422, 78.3768, InterestType.RELAXATION, 4.3),
                createPlace("Paradise Biryani", "Hyderabad", 17.4484, 78.3908, InterestType.FOOD, 4.6),
                createPlace("Shah Ghouse", "Hyderabad", 17.4013, 78.4789, InterestType.FOOD, 4.5),
                createPlace("Laad Bazaar", "Hyderabad", 17.3589, 78.4736, InterestType.SHOPPING, 4.3),
                createPlace("Begum Bazaar", "Hyderabad", 17.3891, 78.4627, InterestType.SHOPPING, 4.2),
                createPlace("Jubilee Hills", "Hyderabad", 17.4239, 78.4101, InterestType.NIGHTLIFE, 4.4),
                createPlace("Banjara Hills", "Hyderabad", 17.4180, 78.4438, InterestType.NIGHTLIFE, 4.3),
                createPlace("KBR National Park", "Hyderabad", 17.4239, 78.4101, InterestType.NATURE, 4.4),
                createPlace("Necklace Road", "Hyderabad", 17.4149, 78.4674, InterestType.RELAXATION, 4.3),

                // Chennai - EXPANDED
                createPlace("Marina Beach", "Chennai", 13.0500, 80.2827, InterestType.RELAXATION, 4.6),
                createPlace("Elliot's Beach", "Chennai", 13.0072, 80.2681, InterestType.RELAXATION, 4.3),
                createPlace("Kapaleeshwarar Temple", "Chennai", 13.0330, 80.2674, InterestType.CULTURE, 4.5),
                createPlace("Government Museum", "Chennai", 13.0696, 80.2406, InterestType.CULTURE, 4.3),
                createPlace("Mylapore", "Chennai", 13.0339, 80.2618, InterestType.CULTURE, 4.4),
                createPlace("San Thome Basilica", "Chennai", 13.0335, 80.2770, InterestType.CULTURE, 4.3),
                createPlace("Covelong Beach", "Chennai", 12.7919, 80.2508, InterestType.NATURE, 4.4),
                createPlace("Guindy National Park", "Chennai", 13.0063, 80.2354, InterestType.NATURE, 4.3),
                createPlace("ECR Food Street", "Chennai", 12.9698, 80.2492, InterestType.FOOD, 4.3),
                createPlace("Murugan Idli Shop", "Chennai", 13.0569, 80.2495, InterestType.FOOD, 4.5),
                createPlace("Saravana Bhavan", "Chennai", 13.0409, 80.2331, InterestType.FOOD, 4.4),
                createPlace("T Nagar", "Chennai", 13.0418, 80.2341, InterestType.SHOPPING, 4.2),
                createPlace("Pondy Bazaar", "Chennai", 13.0472, 80.2393, InterestType.SHOPPING, 4.3),
                createPlace("VGP Universal Kingdom", "Chennai", 12.9098, 80.2588, InterestType.ADVENTURE, 4.3),
                createPlace("MGM Dizzee World", "Chennai", 12.8230, 80.0607, InterestType.ADVENTURE, 4.2),
                createPlace("Nungambakkam Nightlife", "Chennai", 13.0601, 80.2426, InterestType.NIGHTLIFE, 4.2),

                // Kolkata - EXPANDED
                createPlace("Victoria Memorial", "Kolkata", 22.5448, 88.3426, InterestType.CULTURE, 4.7),
                createPlace("Howrah Bridge", "Kolkata", 22.5950, 88.3470, InterestType.CULTURE, 4.6),
                createPlace("Indian Museum", "Kolkata", 22.5580, 88.3510, InterestType.CULTURE, 4.4),
                createPlace("Dakshineswar Temple", "Kolkata", 22.6548, 88.3570, InterestType.CULTURE, 4.5),
                createPlace("College Street", "Kolkata", 22.5736, 88.3639, InterestType.CULTURE, 4.3),
                createPlace("Park Street", "Kolkata", 22.5535, 88.3510, InterestType.NIGHTLIFE, 4.4),
                createPlace("Camac Street", "Kolkata", 22.5488, 88.3514, InterestType.NIGHTLIFE, 4.3),
                createPlace("New Market", "Kolkata", 22.5575, 88.3512, InterestType.SHOPPING, 4.2),
                createPlace("Gariahat Market", "Kolkata", 22.5175, 88.3654, InterestType.SHOPPING, 4.3),
                createPlace("Princep Ghat", "Kolkata", 22.5545, 88.3372, InterestType.RELAXATION, 4.5),
                createPlace("Eco Park", "Kolkata", 22.6070, 88.4712, InterestType.NATURE, 4.4),
                createPlace("Peter Cat", "Kolkata", 22.5535, 88.3510, InterestType.FOOD, 4.5),
                createPlace("Flurys", "Kolkata", 22.5535, 88.3510, InterestType.FOOD, 4.4),
                createPlace("Nicco Park", "Kolkata", 22.5067, 88.4138, InterestType.ADVENTURE, 4.3),
                createPlace("Science City", "Kolkata", 22.5395, 88.4085, InterestType.ADVENTURE, 4.2),

                // Pune - EXPANDED
                createPlace("Shaniwar Wada", "Pune", 18.5196, 73.8554, InterestType.CULTURE, 4.5),
                createPlace("Aga Khan Palace", "Pune", 18.5522, 73.9065, InterestType.CULTURE, 4.4),
                createPlace("Raja Dinkar Kelkar Museum", "Pune", 18.5196, 73.8554, InterestType.CULTURE, 4.3),
                createPlace("Sinhagad Fort", "Pune", 18.3667, 73.7500, InterestType.ADVENTURE, 4.6),
                createPlace("Della Adventure", "Pune", 18.7504, 73.4161, InterestType.ADVENTURE, 4.5),
                createPlace("Koregaon Park", "Pune", 18.5314, 73.9046, InterestType.NIGHTLIFE, 4.3),
                createPlace("Viman Nagar", "Pune", 18.5679, 73.9143, InterestType.NIGHTLIFE, 4.2),
                createPlace("FC Road", "Pune", 18.5074, 73.8077, InterestType.FOOD, 4.4),
                createPlace("Vaishali Restaurant", "Pune", 18.5074, 73.8260, InterestType.FOOD, 4.5),
                createPlace("MG Road", "Pune", 18.5082, 73.8106, InterestType.SHOPPING, 4.2),
                createPlace("Phoenix Market City", "Pune", 18.5593, 73.7798, InterestType.SHOPPING, 4.3),
                createPlace("Osho Teerth Park", "Pune", 18.5317, 73.8552, InterestType.RELAXATION, 4.3),
                createPlace("Pashan Lake", "Pune", 18.5367, 73.7978, InterestType.NATURE, 4.2),
                createPlace("Katraj Snake Park", "Pune", 18.4480, 73.8598, InterestType.NATURE, 4.3),

                // Jaipur - EXPANDED
                createPlace("Hawa Mahal", "Jaipur", 26.9239, 75.8267, InterestType.CULTURE, 4.7),
                createPlace("Amer Fort", "Jaipur", 26.9855, 75.8513, InterestType.CULTURE, 4.8),
                createPlace("City Palace", "Jaipur", 26.9258, 75.8236, InterestType.CULTURE, 4.6),
                createPlace("Jantar Mantar", "Jaipur", 26.9247, 75.8246, InterestType.CULTURE, 4.5),
                createPlace("Jal Mahal", "Jaipur", 26.9531, 75.8458, InterestType.CULTURE, 4.4),
                createPlace("Johari Bazaar", "Jaipur", 26.9196, 75.8250, InterestType.SHOPPING, 4.4),
                createPlace("Bapu Bazaar", "Jaipur", 26.9181, 75.7987, InterestType.SHOPPING, 4.3),
                createPlace("Nahargarh Fort", "Jaipur", 26.9412, 75.8142, InterestType.NATURE, 4.5),
                createPlace("Jaigarh Fort", "Jaipur", 26.9856, 75.8513, InterestType.ADVENTURE, 4.4),
                createPlace("Chokhi Dhani", "Jaipur", 26.7923, 75.8243, InterestType.FOOD, 4.6),
                createPlace("Laxmi Mishthan Bhandar", "Jaipur", 26.9196, 75.8250, InterestType.FOOD, 4.5),
                createPlace("Bar Palladio", "Jaipur", 26.9531, 75.8458, InterestType.NIGHTLIFE, 4.4),
                createPlace("Jaipur Nightlife", "Jaipur", 26.9211, 75.7879, InterestType.NIGHTLIFE, 4.3),
                createPlace("Jal Mahal Sunset", "Jaipur", 26.9531, 75.8458, InterestType.RELAXATION, 4.5),

                // Goa - EXPANDED
                createPlace("Calangute Beach", "Goa", 15.5436, 73.7553, InterestType.NATURE, 4.5),
                createPlace("Baga Beach", "Goa", 15.5535, 73.7493, InterestType.RELAXATION, 4.5),
                createPlace("Anjuna Beach", "Goa", 15.5768, 73.7394, InterestType.NIGHTLIFE, 4.4),
                createPlace("Vagator Beach", "Goa", 15.5995, 73.7345, InterestType.NATURE, 4.4),
                createPlace("Palolem Beach", "Goa", 15.0100, 74.0231, InterestType.RELAXATION, 4.6),
                createPlace("Dudhsagar Falls", "Goa", 15.3142, 74.3140, InterestType.NATURE, 4.7),
                createPlace("Basilica of Bom Jesus", "Goa", 15.5014, 73.9117, InterestType.CULTURE, 4.6),
                createPlace("Se Cathedral", "Goa", 15.5014, 73.9117, InterestType.CULTURE, 4.5),
                createPlace("Fontainhas", "Goa", 15.4989, 73.8278, InterestType.CULTURE, 4.5),
                createPlace("Saturday Night Market", "Goa", 15.5768, 73.7394, InterestType.SHOPPING, 4.3),
                createPlace("Flea Market Anjuna", "Goa", 15.5768, 73.7394, InterestType.SHOPPING, 4.4),
                createPlace("Fisherman's Wharf", "Goa", 15.4909, 73.8278, InterestType.FOOD, 4.5),
                createPlace("Vinayak Family Restaurant", "Goa", 15.5436, 73.7553, InterestType.FOOD, 4.4),
                createPlace("Tito's Lane", "Goa", 15.5535, 73.7493, InterestType.NIGHTLIFE, 4.5),
                createPlace("Curlies Beach Shack", "Goa", 15.5768, 73.7394, InterestType.NIGHTLIFE, 4.4),
                createPlace("Water Sports Calangute", "Goa", 15.5436, 73.7553, InterestType.ADVENTURE, 4.5),
                createPlace("Scuba Diving Grande Island", "Goa", 15.3142, 73.9140, InterestType.ADVENTURE, 4.6),

                // Ahmedabad - NEW
                createPlace("Sabarmati Ashram", "Ahmedabad", 23.0603, 72.5799, InterestType.CULTURE, 4.6),
                createPlace("Adalaj Stepwell", "Ahmedabad", 23.1653, 72.5494, InterestType.CULTURE, 4.5),
                createPlace("Sidi Saiyyed Mosque", "Ahmedabad", 23.0315, 72.5854, InterestType.CULTURE, 4.4),
                createPlace("Kankaria Lake", "Ahmedabad", 23.0082, 72.6046, InterestType.RELAXATION, 4.4),
                createPlace("Law Garden Night Market", "Ahmedabad", 23.0282, 72.5546, InterestType.SHOPPING, 4.3),
                createPlace("Manek Chowk", "Ahmedabad", 23.0244, 72.5871, InterestType.FOOD, 4.5),
                createPlace("Agashiye Restaurant", "Ahmedabad", 23.0244, 72.5871, InterestType.FOOD, 4.6),
                createPlace("CG Road", "Ahmedabad", 23.0315, 72.5585, InterestType.NIGHTLIFE, 4.3),
                createPlace("Shanku's Water Park", "Ahmedabad", 23.0358, 72.5063, InterestType.ADVENTURE, 4.4),
                createPlace("Thol Lake", "Ahmedabad", 23.2828, 72.4087, InterestType.NATURE, 4.3),

                // Kochi - NEW
                createPlace("Fort Kochi", "Kochi", 9.9658, 76.2427, InterestType.CULTURE, 4.6),
                createPlace("Chinese Fishing Nets", "Kochi", 9.9658, 76.2427, InterestType.CULTURE, 4.5),
                createPlace("Mattancherry Palace", "Kochi", 9.9588, 76.2606, InterestType.CULTURE, 4.4),
                createPlace("Marine Drive", "Kochi", 9.9733, 76.2933, InterestType.RELAXATION, 4.5),
                createPlace("Backwaters", "Kochi", 9.5916, 76.5222, InterestType.NATURE, 4.7),
                createPlace("Cherai Beach", "Kochi", 10.1374, 76.1781, InterestType.NATURE, 4.4),
                createPlace("Kerala Kathakali Centre", "Kochi", 9.9658, 76.2427, InterestType.CULTURE, 4.5),
                createPlace("Jew Town", "Kochi", 9.9589, 76.2606, InterestType.SHOPPING, 4.3),
                createPlace("Broadway Market", "Kochi", 9.9816, 76.2844, InterestType.SHOPPING, 4.2),
                createPlace("Dhe Puttu", "Kochi", 9.9658, 76.2427, InterestType.FOOD, 4.5),
                createPlace("Grand Hotel Restaurant", "Kochi", 9.9658, 76.2427, InterestType.FOOD, 4.4),
                createPlace("MG Road Kochi", "Kochi", 9.9733, 76.2844, InterestType.NIGHTLIFE, 4.3),
                createPlace("Wonderla Kochi", "Kochi", 10.0468, 76.3831, InterestType.ADVENTURE, 4.5),
                createPlace("Athirapally Falls", "Kochi", 10.2857, 76.5697, InterestType.ADVENTURE, 4.6),

                // Chandigarh - NEW
                createPlace("Rock Garden", "Chandigarh", 30.7522, 76.8074, InterestType.CULTURE, 4.6),
                createPlace("Sukhna Lake", "Chandigarh", 30.7420, 76.8185, InterestType.RELAXATION, 4.5),
                createPlace("Rose Garden", "Chandigarh", 30.7510, 76.7656, InterestType.NATURE, 4.4),
                createPlace("Capitol Complex", "Chandigarh", 30.7631, 76.8057, InterestType.CULTURE, 4.5),
                createPlace("Sector 17 Market", "Chandigarh", 30.7413, 76.7792, InterestType.SHOPPING, 4.3),
                createPlace("Elante Mall", "Chandigarh", 30.7073, 76.8010, InterestType.SHOPPING, 4.4),
                createPlace("Indian Coffee House", "Chandigarh", 30.7413, 76.7792, InterestType.FOOD, 4.3),
                createPlace("Nik Baker's", "Chandigarh", 30.7071, 76.7934, InterestType.FOOD, 4.5),
                createPlace("Sector 26", "Chandigarh", 30.7307, 76.7989, InterestType.NIGHTLIFE, 4.4),
                createPlace("Thunder Zone", "Chandigarh", 30.7073, 76.8010, InterestType.ADVENTURE, 4.3),
                createPlace("Timber Trail", "Chandigarh", 30.9247, 77.1855, InterestType.ADVENTURE, 4.5),
                createPlace("Pinjore Gardens", "Chandigarh", 30.7961, 76.9151, InterestType.NATURE, 4.4)
        );
    }

    private List<Vehicle> buildVehicles() {
        return List.of(
                createVehicle(VehicleType.CAB, 3, "Arjun Kumar", "KA01AB1234"),
                createVehicle(VehicleType.CAB, 3, "Riya Sharma", "MH02CD5678"),
                createVehicle(VehicleType.MINI_BUS, 8, "Vikram Singh", "DL03EF9012"),
                createVehicle(VehicleType.MINI_BUS, 8, "Meera Nair", "KA04GH3456"),
                createVehicle(VehicleType.BUS, 20, "Sandeep Rao", "MH05IJ7890"));
    }

    private Place createPlace(String name, String city, double lat, double lon, InterestType category, double rating) {
        Place place = new Place();
        place.setName(name);
        place.setCity(city);
        place.setLatitude(lat);
        place.setLongitude(lon);
        place.setCategory(category);
        place.setRating(rating);
        return place;
    }

    private Vehicle createVehicle(VehicleType type, int capacity, String driver, String number) {
        Vehicle vehicle = new Vehicle();
        vehicle.setVehicleType(type);
        vehicle.setCapacity(capacity);
        vehicle.setDriverName(driver);
        vehicle.setVehicleNumber(number);
        vehicle.setAvailabilityStatus(AvailabilityStatus.AVAILABLE);
        return vehicle;
    }
}