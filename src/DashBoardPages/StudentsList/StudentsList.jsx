import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import useAxiosSecure from "../../CustomHooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../CustomHooks/useAuth";
import { uploadImageToImgBB } from "../../util/util";
import axios from "axios";

const sampleDistricts = [
  {
    name: "Bagerhat",
    thanas: [
      "Bagerhat Sadar",
      "Chitalmari",
      "Fakirhat",
      "Kachua",
      "Mollahat",
      "Mongla",
      "Morrelganj",
      "Rampal",
      "Sarankhola",
    ],
  },
  {
    name: "Bandarban",
    thanas: [
      "Bandarban Sadar",
      "Alikadam",
      "Lama",
      "Naikhongchhari",
      "Rowangchhari",
      "Ruma",
      "Thanchi",
    ],
  },
  {
    name: "Barguna",
    thanas: [
      "Barguna Sadar",
      "Amtali",
      "Bamna",
      "Betagi",
      "Patharghata",
      "Taltali",
    ],
  },
  {
    name: "Barishal",
    thanas: [
      "Barishal Sadar",
      "Agailjhara",
      "Babuganj",
      "Bakerganj",
      "Banaripara",
      "Gournadi",
      "Hizla",
      "Mehendiganj",
      "Muladi",
      "Wazirpur",
      "Airport",
      "Bandar",
      "Kaunia",
      "Kotwali",
      "Rupatali",
      "Vatar",
    ],
  },
  {
    name: "Bhola",
    thanas: [
      "Bhola Sadar",
      "Burhanuddin",
      "Char Fasson",
      "Daulatkhan",
      "Lalmohan",
      "Manpura",
      "Tazumuddin",
    ],
  },
  {
    name: "Bogra",
    thanas: [
      "Bogra Sadar",
      "Adamdighi",
      "Dhunat",
      "Dupchanchia",
      "Gabtali",
      "Kahaloo",
      "Nandigram",
      "Sariakandi",
      "Sherpur",
      "Shibganj",
      "Sonatala",
    ],
  },
  {
    name: "Brahmanbaria",
    thanas: [
      "Brahmanbaria Sadar",
      "Akhaura",
      "Ashuganj",
      "Bancharampur",
      "Bijoynagar",
      "Kasba",
      "Nabinagar",
      "Nasirnagar",
      "Sarail",
    ],
  },
  {
    name: "Chandpur",
    thanas: [
      "Chandpur Sadar",
      "Faridganj",
      "Haimchar",
      "Hajiganj",
      "Kachua",
      "Matlab Dakshin",
      "Matlab Uttar",
      "Shahrasti",
    ],
  },
  {
    name: "Chapainawabganj",
    thanas: [
      "Chapainawabganj Sadar",
      "Bholahat",
      "Gomostapur",
      "Nachol",
      "Shibganj",
    ],
  },
  {
    name: "Chattogram",
    thanas: [
      "Pahartali",
      "Kotwali",
      "Panchlaish",
      "Double Mooring",
      "Chandgaon",
      "Halishahar",
      "Khulshi",
      "Bayazid",
      "Chawkbazar",
      "Sadarghat",
      "Patenga",
      "Bandar",
      "Akbarshah",
      "Bakoliya",
      "Lohagara",
      "Satkania",
      "Banshkhali",
      "Anwara",
      "Raozan",
      "Mirsharai",
      "Fatikchhari",
      "Boalkhali",
      "Chandanaish",
      "Hathazari",
      "Patiya",
      "Rangunia",
      "Sandwip",
      "Sitakunda",
      "Karnaphuli",
      "EPZ",
    ],
  },
  {
    name: "Chuadanga",
    thanas: ["Chuadanga Sadar", "Alamdanga", "Damurhuda", "Jibannagar"],
  },
  {
    name: "Comilla",
    thanas: [
      "Comilla Sadar",
      "Debidwar",
      "Laksam",
      "Nangalkot",
      "Muradnagar",
      "Daudkandi",
      "Homna",
      "Titas",
      "Chauddagram",
      "Barura",
      "Brahmanpara",
      "Burichong",
      "Chandina",
      "Meghna",
      "Sadar Dakshin",
    ],
  },
  {
    name: "Cox's Bazar",
    thanas: [
      "Cox's Bazar Sadar",
      "Chakaria",
      "Kutubdia",
      "Maheshkhali",
      "Pekua",
      "Ramu",
      "Teknaf",
      "Ukhia",
      "Eidgaon",
    ],
  },
  {
    name: "Dhaka",
    thanas: [
      "Dhanmondi",
      "Gulshan",
      "Mirpur",
      "Tejgaon",
      "Uttara",
      "Motijheel",
      "Savar",
      "Keraniganj",
      "Nawabganj",
      "Dohar",
      "Dhamrai",
      "Adabor",
      "Badda",
      "Bangsal",
      "Bhashantek",
      "Cantonment",
      "Chowkbazar",
      "Darus Salam",
      "Demra",
      "Gendaria",
      "Hatirjheel",
      "Hazaribagh",
      "Kadamtali",
      "Kafrul",
      "Kalabagan",
      "Kamrangirchar",
      "Khilgaon",
      "Khilkhet",
      "Kotwali",
      "Mohammadpur",
      "Mugda",
      "Paltan",
      "Pallabi",
      "Ramna",
      "Rampura",
      "Sabujbagh",
      "Shah Ali",
      "Shahbagh",
      "Shahjahanpur",
      "Sher-e-Bangla Nagar",
      "Shyampur",
      "Sutrapur",
      "Tejgaon Industrial Area",
      "Turag",
      "Uttara Paschim",
      "Uttara Purbo",
      "Uttarkhan",
    ],
  },
  {
    name: "Dinajpur",
    thanas: [
      "Dinajpur Sadar",
      "Birampur",
      "Birganj",
      "Biral",
      "Bochaganj",
      "Chirirbandar",
      "Phulbari",
      "Ghoraghat",
      "Hakimpur",
      "Kaharole",
      "Khansama",
      "Nawabganj",
      "Parbatipur",
    ],
  },
  {
    name: "Faridpur",
    thanas: [
      "Faridpur Sadar",
      "Alfadanga",
      "Boalmari",
      "Char Bhadrasan",
      "Madhukhali",
      "Nagarkanda",
      "Bhanga",
      "Sadarpur",
      "Saltha",
    ],
  },
  {
    name: "Feni",
    thanas: [
      "Feni Sadar",
      "Chhagalnaiya",
      "Parshuram",
      "Daganbhuiyan",
      "Sonagazi",
      "Fulgazi",
    ],
  },
  {
    name: "Gaibandha",
    thanas: [
      "Gaibandha Sadar",
      "Palashbari",
      "Sadullapur",
      "Saghata",
      "Sundarganj",
      "Gobindaganj",
      "Fulchhari",
    ],
  },
  {
    name: "Gazipur",
    thanas: [
      "Gazipur Sadar",
      "Kaliakair",
      "Kapasia",
      "Kaliganj",
      "Sreepur",
      "Tongi Purbo",
      "Tongi Paschim",
      "Pubail",
      "Gacha",
      "Basan",
      "Konabari",
    ],
  },
  {
    name: "Gopalganj",
    thanas: [
      "Gopalganj Sadar",
      "Kotalipara",
      "Muksudpur",
      "Tungipara",
      "Kashiani",
    ],
  },
  {
    name: "Habiganj",
    thanas: [
      "Habiganj Sadar",
      "Ajmiriganj",
      "Baniachong",
      "Lakhai",
      "Nabiganj",
      "Madhabpur",
      "Chunarughat",
      "Bahubal",
      "Shaistaganj",
    ],
  },
  {
    name: "Jamalpur",
    thanas: [
      "Jamalpur Sadar",
      "Baksiganj",
      "Dewanganj",
      "Islampur",
      "Melandaha",
      "Sarishabari",
      "Madarganj",
    ],
  },
  {
    name: "Jessore",
    thanas: [
      "Jessore Sadar",
      "Abhaynagar",
      "Bagherpara",
      "Chaugachha",
      "Jhikargachha",
      "Keshabpur",
      "Manirampur",
      "Sharsha",
    ],
  },
  {
    name: "Jhalakathi",
    thanas: ["Jhalakathi Sadar", "Kathalia", "Nalchity", "Rajapur"],
  },
  {
    name: "Jhenaidah",
    thanas: [
      "Jhenaidah Sadar",
      "Kaliganj",
      "Kotchandpur",
      "Maheshpur",
      "Shailkupa",
      "Harinakunda",
    ],
  },
  {
    name: "Joypurhat",
    thanas: ["Joypurhat Sadar", "Akkelpur", "Kalai", "Panchbibi", "Khetlal"],
  },
  {
    name: "Khagrachhari",
    thanas: [
      "Khagrachhari Sadar",
      "Lakshmichhari",
      "Dighinala",
      "Panchhari",
      "Mahalchhari",
      "Manikchhari",
      "Guimara",
      "Matiranga",
      "Ramgarh",
    ],
  },
  {
    name: "Khulna",
    thanas: [
      "Khalishpur",
      "Sonadanga",
      "Daulatpur",
      "Koyra",
      "Dumuria",
      "Batiaghata",
      "Rupsha",
      "Terokhada",
      "Phultala",
      "Dighalia",
      "Khulna Sadar",
      "Khan Jahan Ali",
      "Aranghata",
    ],
  },
  {
    name: "Kishoreganj",
    thanas: [
      "Kishoreganj Sadar",
      "Bajitpur",
      "Bhairab",
      "Hossainpur",
      "Katiadi",
      "Kuliarchar",
      "Karimganj",
      "Austagram",
      "Itna",
      "Mithamain",
      "Pakundia",
      "Tarail",
    ],
  },
  {
    name: "Kurigram",
    thanas: [
      "Kurigram Sadar",
      "Bhurungamari",
      "Nageshwari",
      "Phulbari",
      "Rajarhat",
      "Ulipur",
      "Chilmari",
      "Rowmari",
      "Char Rajibpur",
    ],
  },
  {
    name: "Kushtia",
    thanas: [
      "Kushtia Sadar",
      "Bheramara",
      "Kumarkhali",
      "Mirpur",
      "Daulatpur",
      "Khoksa",
    ],
  },
  {
    name: "Lakshmipur",
    thanas: ["Lakshmipur Sadar", "Raipur", "Ramganj", "Ramgati", "Komolnagar"],
  },
  {
    name: "Lalmonirhat",
    thanas: [
      "Lalmonirhat Sadar",
      "Aditmari",
      "Hatibandha",
      "Patgram",
      "Kaliganj",
    ],
  },
  {
    name: "Madaripur",
    thanas: ["Madaripur Sadar", "Kalkini", "Rajoir", "Shibchar", "Dasar"],
  },
  {
    name: "Magura",
    thanas: ["Magura Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
  },
  {
    name: "Manikganj",
    thanas: [
      "Manikganj Sadar",
      "Singair",
      "Saturia",
      "Shibalaya",
      "Daulatpur",
      "Ghior",
      "Harirampur",
    ],
  },
  {
    name: "Meherpur",
    thanas: ["Meherpur Sadar", "Mujibnagar", "Gangni"],
  },
  {
    name: "Moulvibazar",
    thanas: [
      "Moulvibazar Sadar",
      "Barlekha",
      "Juri",
      "Kamalganj",
      "Kulaura",
      "Rajnagar",
      "Sreemangal",
    ],
  },
  {
    name: "Munshiganj",
    thanas: [
      "Munshiganj Sadar",
      "Lohajang",
      "Sirajdikhan",
      "Sreenagar",
      "Gazaria",
      "Tongibari",
    ],
  },
  {
    name: "Mymensingh",
    thanas: [
      "Mymensingh Sadar",
      "Trishal",
      "Bhaluka",
      "Ishwarganj",
      "Haluaghat",
      "Nandail",
      "Phulpur",
      "Muktagachha",
      "Gafargaon",
      "Dobaura",
      "Gouripur",
      "Phulbaria",
      "Tarakanda",
      "Kotwali",
    ],
  },
  {
    name: "Naogaon",
    thanas: [
      "Naogaon Sadar",
      "Badalgachhi",
      "Manda",
      "Mohadevpur",
      "Porsha",
      "Raninagar",
      "Sapahar",
      "Patnitala",
      "Dhamoirhat",
      "Niamatpur",
      "Atrai",
    ],
  },
  {
    name: "Narail",
    thanas: ["Narail Sadar", "Lohagara", "Kalia"],
  },
  {
    name: "Narayanganj",
    thanas: [
      "Narayanganj Sadar",
      "Araihazar",
      "Bandar",
      "Rupganj",
      "Sonargaon",
    ],
  },
  {
    name: "Narsingdi",
    thanas: [
      "Narsingdi Sadar",
      "Belabo",
      "Monohardi",
      "Raipura",
      "Shibpur",
      "Palash",
    ],
  },
  {
    name: "Natore",
    thanas: [
      "Natore Sadar",
      "Baraigram",
      "Bagatipara",
      "Lalpur",
      "Singra",
      "Gurudaspur",
      "Naldanga",
    ],
  },
  {
    name: "Netrokona",
    thanas: [
      "Netrokona Sadar",
      "Purbadhala",
      "Atpara",
      "Mohanganj",
      "Kalmakanda",
      "Durgapur",
      "Khaliajuri",
      "Barhatta",
      "Kendua",
      "Madan",
    ],
  },
  {
    name: "Nilphamari",
    thanas: [
      "Nilphamari Sadar",
      "Jaldhaka",
      "Domar",
      "Saidpur",
      "Kishoreganj",
      "Dimla",
    ],
  },
  {
    name: "Noakhali",
    thanas: [
      "Noakhali Sadar",
      "Begumganj",
      "Chatkhil",
      "Hatiya",
      "Companiganj",
      "Subarnachar",
      "Senbagh",
      "Sonaimuri",
      "Kabirhat",
    ],
  },
  {
    name: "Pabna",
    thanas: [
      "Pabna Sadar",
      "Bera",
      "Santhia",
      "Chatmohar",
      "Faridpur",
      "Ishwardi",
      "Atgharia",
      "Sujanagar",
      "Bhangura",
    ],
  },
  {
    name: "Panchagarh",
    thanas: ["Panchagarh Sadar", "Debiganj", "Boda", "Tetulia", "Atwari"],
  },
  {
    name: "Patuakhali",
    thanas: [
      "Patuakhali Sadar",
      "Bauphal",
      "Dashmina",
      "Galachipa",
      "Kalapara",
      "Rangabali",
      "Dumki",
      "Mirzaganj",
    ],
  },
  {
    name: "Pirojpur",
    thanas: [
      "Pirojpur Sadar",
      "Bhandaria",
      "Kawkhali",
      "Mathbaria",
      "Nazirpur",
      "Nesarabad",
      "Indurkani",
    ],
  },
  {
    name: "Rajbari",
    thanas: ["Rajbari Sadar", "Baliakandi", "Kalukhali", "Pangsha", "Goalanda"],
  },
  {
    name: "Rajshahi",
    thanas: [
      "Boalia",
      "Motihar",
      "Shah Makhdum",
      "Puthia",
      "Bagha",
      "Tanore",
      "Durgapur",
      "Charghat",
      "Godagari",
      "Paba",
      "Alampur",
      "Mohonpur",
      "Bagmara",
      "Rajpara",
      "Chandrima",
      "Kasiadanga",
      "Airport",
    ],
  },
  {
    name: "Rangamati",
    thanas: [
      "Rangamati Sadar",
      "Baghaichhari",
      "Barkal",
      "Kaptai",
      "Kawkhali",
      "Naniarchar",
      "Rajasthali",
      "Belaichhari",
      "Jurachhari",
      "Langadu",
    ],
  },
  {
    name: "Rangpur",
    thanas: [
      "Rangpur Sadar",
      "Kaunia",
      "Pirganj",
      "Badarganj",
      "Gangachara",
      "Mithapukur",
      "Taraganj",
      "Pirgachha",
      "Kotwali",
      "Tajhat",
      "Mahiganj",
      "Haragachh",
      "Hajirhat",
      "Parshuram",
    ],
  },
  {
    name: "Satkhira",
    thanas: [
      "Satkhira Sadar",
      "Assasuni",
      "Debhata",
      "Kaliganj",
      "Kalaroa",
      "Tala",
      "Shyamnagar",
    ],
  },
  {
    name: "Shariatpur",
    thanas: [
      "Shariatpur Sadar",
      "Bhedarganj",
      "Damudya",
      "Naria",
      "Zanjira",
      "Gosairhat",
    ],
  },
  {
    name: "Sherpur",
    thanas: ["Sherpur Sadar", "Nakla", "Nalitabari", "Sreebardi", "Jhenaigati"],
  },
  {
    name: "Sirajganj",
    thanas: [
      "Sirajganj Sadar",
      "Kazipur",
      "Raiganj",
      "Shahjadpur",
      "Tarash",
      "Ullahpara",
      "Chauhali",
      "Belkuchi",
      "Kamarkhanda",
    ],
  },
  {
    name: "Sunamganj",
    thanas: [
      "Sunamganj Sadar",
      "Bishwamvarpur",
      "Chhatak",
      "Derai",
      "Dharampasha",
      "Dowarabazar",
      "Jagannathpur",
      "Sullah",
      "Tahirpur",
      "Dakshin Sunamganj",
      "Jamalganj",
    ],
  },
  {
    name: "Sylhet",
    thanas: [
      "Sylhet Sadar",
      "Fenchuganj",
      "Companiganj",
      "Golapganj",
      "Beanibazar",
      "Osmaninagar",
      "Bishwanath",
      "Jalalabad",
      "Balaganj",
      "Dakshin Surma",
      "Gowainghat",
      "Kanaighat",
      "Kotwali",
      "Airport",
      "Shah Paran",
      "Jaintiapur",
    ],
  },
  {
    name: "Tangail",
    thanas: [
      "Tangail Sadar",
      "Delduar",
      "Bhuapur",
      "Nagarpur",
      "Gopalpur",
      "Madhupur",
      "Mirzapur",
      "Sakhipur",
      "Kalihati",
      "Basail",
      "Ghatail",
    ],
  },
  {
    name: "Thakurgaon",
    thanas: [
      "Thakurgaon Sadar",
      "Pirganj",
      "Ranisankail",
      "Haripur",
      "Baliadangi",
    ],
  },
  {
    name: "Gopalganj",
    thanas: [
      "Gopalganj Sadar",
      "Kotalipara",
      "Muksudpur",
      "Tungipara",
      "Kashiani",
    ],
  },
  {
    name: "Kishoreganj",
    thanas: [
      "Kishoreganj Sadar",
      "Bajitpur",
      "Bhairab",
      "Hossainpur",
      "Katiadi",
      "Kuliarchar",
      "Karimganj",
      "Austagram",
      "Itna",
      "Mithamain",
      "Pakundia",
      "Tarail",
    ],
  },
  {
    name: "Bogra",
    thanas: [
      "Bogra Sadar",
      "Adamdighi",
      "Dhunat",
      "Dupchanchia",
      "Gabtali",
      "Kahaloo",
      "Nandigram",
      "Sariakandi",
      "Sherpur",
      "Shibganj",
      "Sonatala",
    ],
  },
  {
    name: "Jhenaidah",
    thanas: [
      "Jhenaidah Sadar",
      "Kaliganj",
      "Kotchandpur",
      "Maheshpur",
      "Shailkupa",
      "Harinakunda",
    ],
  },
  {
    name: "Narail",
    thanas: ["Narail Sadar", "Lohagara", "Kalia"],
  },
  {
    name: "Narayanganj",
    thanas: [
      "Narayanganj Sadar",
      "Araihazar",
      "Bandar",
      "Rupganj",
      "Sonargaon",
    ],
  },
  {
    name: "Panchagarh",
    thanas: ["Panchagarh Sadar", "Debiganj", "Boda", "Tetulia", "Atwari"],
  },
  {
    name: "Rajbari",
    thanas: ["Rajbari Sadar", "Baliakandi", "Kalukhali", "Pangsha", "Goalanda"],
  },
  {
    name: "Bhola",
    thanas: [
      "Bhola Sadar",
      "Burhanuddin",
      "Char Fasson",
      "Daulatkhan",
      "Lalmohan",
      "Manpura",
      "Tazumuddin",
    ],
  },
  {
    name: "Dinajpur",
    thanas: [
      "Dinajpur Sadar",
      "Birampur",
      "Birganj",
      "Biral",
      "Bochaganj",
      "Chirirbandar",
      "Phulbari",
      "Ghoraghat",
      "Hakimpur",
      "Kaharole",
      "Khansama",
      "Nawabganj",
      "Parbatipur",
    ],
  },
  {
    name: "Faridpur",
    thanas: [
      "Faridpur Sadar",
      "Alfadanga",
      "Boalmari",
      "Char Bhadrasan",
      "Madhukhali",
      "Nagarkanda",
      "Bhanga",
      "Sadarpur",
      "Saltha",
    ],
  },
  {
    name: "Gaibandha",
    thanas: [
      "Gaibandha Sadar",
      "Palashbari",
      "Sadullapur",
      "Saghata",
      "Sundarganj",
      "Gobindaganj",
      "Fulchhari",
    ],
  },
  {
    name: "Habiganj",
    thanas: [
      "Habiganj Sadar",
      "Ajmiriganj",
      "Baniachong",
      "Lakhai",
      "Nabiganj",
      "Madhabpur",
      "Chunarughat",
      "Bahubal",
      "Shaistaganj",
    ],
  },
  {
    name: "Khagrachhari",
    thanas: [
      "Khagrachhari Sadar",
      "Lakshmichhari",
      "Dighinala",
      "Panchhari",
      "Mahalchhari",
      "Manikchhari",
      "Guimara",
      "Matiranga",
      "Ramgarh",
    ],
  },
  {
    name: "Kurigram",
    thanas: [
      "Kurigram Sadar",
      "Bhurungamari",
      "Nageshwari",
      "Phulbari",
      "Rajarhat",
      "Ulipur",
      "Chilmari",
      "Rowmari",
      "Char Rajibpur",
    ],
  },
  {
    name: "Lalmonirhat",
    thanas: [
      "Lalmonirhat Sadar",
      "Aditmari",
      "Hatibandha",
      "Patgram",
      "Kaliganj",
    ],
  },
  {
    name: "Madaripur",
    thanas: ["Madaripur Sadar", "Kalkini", "Rajoir", "Shibchar", "Dasar"],
  },
  {
    name: "Manikganj",
    thanas: [
      "Manikganj Sadar",
      "Singair",
      "Saturia",
      "Shibalaya",
      "Daulatpur",
      "Ghior",
      "Harirampur",
    ],
  },
  {
    name: "Meherpur",
    thanas: ["Meherpur Sadar", "Mujibnagar", "Gangni"],
  },
  {
    name: "Munshiganj",
    thanas: [
      "Munshiganj Sadar",
      "Lohajang",
      "Sirajdikhan",
      "Sreenagar",
      "Gazaria",
      "Tongibari",
    ],
  },
  {
    name: "Netrokona",
    thanas: [
      "Netrokona Sadar",
      "Purbadhala",
      "Atpara",
      "Mohanganj",
      "Kalmakanda",
      "Durgapur",
      "Khaliajuri",
      "Barhatta",
      "Kendua",
      "Madan",
    ],
  },
  {
    name: "Nilphamari",
    thanas: [
      "Nilphamari Sadar",
      "Jaldhaka",
      "Domar",
      "Saidpur",
      "Kishoreganj",
      "Dimla",
    ],
  },
  {
    name: "Noakhali",
    thanas: [
      "Noakhali Sadar",
      "Begumganj",
      "Chatkhil",
      "Hatiya",
      "Companiganj",
      "Subarnachar",
      "Senbagh",
      "Sonaimuri",
      "Kabirhat",
    ],
  },
  {
    name: "Pabna",
    thanas: [
      "Pabna Sadar",
      "Bera",
      "Santhia",
      "Chatmohar",
      "Faridpur",
      "Ishwardi",
      "Atgharia",
      "Sujanagar",
      "Bhangura",
    ],
  },
  {
    name: "Pirojpur",
    thanas: [
      "Pirojpur Sadar",
      "Bhandaria",
      "Kawkhali",
      "Mathbaria",
      "Nazirpur",
      "Nesarabad",
      "Indurkani",
    ],
  },
  {
    name: "Rangamati",
    thanas: [
      "Rangamati Sadar",
      "Baghaichhari",
      "Barkal",
      "Kaptai",
      "Kawkhali",
      "Naniarchar",
      "Rajasthali",
      "Belaichhari",
      "Jurachhari",
      "Langadu",
    ],
  },
  {
    name: "Shariatpur",
    thanas: [
      "Shariatpur Sadar",
      "Bhedarganj",
      "Damudya",
      "Naria",
      "Zanjira",
      "Gosairhat",
    ],
  },
  {
    name: "Sirajganj",
    thanas: [
      "Sirajganj Sadar",
      "Kazipur",
      "Raiganj",
      "Shahjadpur",
      "Tarash",
      "Ullahpara",
      "Chauhali",
      "Belkuchi",
      "Kamarkhanda",
    ],
  },
  {
    name: "Sunamganj",
    thanas: [
      "Sunamganj Sadar",
      "Bishwamvarpur",
      "Chhatak",
      "Derai",
      "Dharampasha",
      "Dowarabazar",
      "Jagannathpur",
      "Sullah",
      "Tahirpur",
      "Dakshin Sunamganj",
      "Jamalganj",
    ],
  },
  {
    name: "Jessore",
    thanas: [
      "Jessore Sadar",
      "Abhaynagar",
      "Bagherpara",
      "Chaugachha",
      "Jhikargachha",
      "Keshabpur",
      "Manirampur",
      "Sharsha",
    ],
  },
  {
    name: "Barguna",
    thanas: [
      "Barguna Sadar",
      "Amtali",
      "Bamna",
      "Betagi",
      "Patharghata",
      "Taltali",
    ],
  },
  {
    name: "Jhalakathi",
    thanas: ["Jhalakathi Sadar", "Kathalia", "Nalchity", "Rajapur"],
  },
  {
    name: "Kushtia",
    thanas: [
      "Kushtia Sadar",
      "Bheramara",
      "Kumarkhali",
      "Mirpur",
      "Daulatpur",
      "Khoksa",
    ],
  },
  {
    name: "Lakshmipur",
    thanas: ["Lakshmipur Sadar", "Raipur", "Ramganj", "Ramgati", "Komolnagar"],
  },
  {
    name: "Magura",
    thanas: ["Magura Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
  },
  {
    name: "Naogaon",
    thanas: [
      "Naogaon Sadar",
      "Badalgachhi",
      "Manda",
      "Mohadevpur",
      "Porsha",
      "Raninagar",
      "Sapahar",
      "Patnitala",
      "Dhamoirhat",
      "Niamatpur",
      "Atrai",
    ],
  },
  {
    name: "Narsingdi",
    thanas: [
      "Narsingdi Sadar",
      "Belabo",
      "Monohardi",
      "Raipura",
      "Shibpur",
      "Palash",
    ],
  },
  {
    name: "Natore",
    thanas: [
      "Natore Sadar",
      "Baraigram",
      "Bagatipara",
      "Lalpur",
      "Singra",
      "Gurudaspur",
      "Naldanga",
    ],
  },
  {
    name: "Patuakhali",
    thanas: [
      "Patuakhali Sadar",
      "Bauphal",
      "Dashmina",
      "Galachipa",
      "Kalapara",
      "Rangabali",
      "Dumki",
      "Mirzaganj",
    ],
  },
  {
    name: "Satkhira",
    thanas: [
      "Satkhira Sadar",
      "Assasuni",
      "Debhata",
      "Kaliganj",
      "Kalaroa",
      "Tala",
      "Shyamnagar",
    ],
  },
  {
    name: "Sherpur",
    thanas: ["Sherpur Sadar", "Nakla", "Nalitabari", "Sreebardi", "Jhenaigati"],
  },
  {
    name: "Thakurgaon",
    thanas: [
      "Thakurgaon Sadar",
      "Pirganj",
      "Ranisankail",
      "Haripur",
      "Baliadangi",
    ],
  },
  {
    name: "Joypurhat",
    thanas: ["Joypurhat Sadar", "Akkelpur", "Kalai", "Panchbibi", "Khetlal"],
  },
  {
    name: "Khulna",
    thanas: [
      "Khalishpur",
      "Sonadanga",
      "Daulatpur",
      "Koyra",
      "Dumuria",
      "Batiaghata",
      "Rupsha",
      "Terokhada",
      "Phultala",
      "Dighalia",
      "Khulna Sadar",
      "Khan Jahan Ali",
      "Aranghata",
    ],
  },
  {
    name: "Bogra",
    thanas: [
      "Bogra Sadar",
      "Adamdighi",
      "Dhunat",
      "Dupchanchia",
      "Gabtali",
      "Kahaloo",
      "Nandigram",
      "Sariakandi",
      "Sherpur",
      "Shibganj",
      "Sonatala",
    ],
  },
  {
    name: "Jhenaidah",
    thanas: [
      "Jhenaidah Sadar",
      "Kaliganj",
      "Kotchandpur",
      "Maheshpur",
      "Shailkupa",
      "Harinakunda",
    ],
  },
  {
    name: "Narail",
    thanas: ["Narail Sadar", "Lohagara", "Kalia"],
  },
  {
    name: "Narayanganj",
    thanas: [
      "Narayanganj Sadar",
      "Araihazar",
      "Bandar",
      "Rupganj",
      "Sonargaon",
    ],
  },
  {
    name: "Panchagarh",
    thanas: ["Panchagarh Sadar", "Debiganj", "Boda", "Tetulia", "Atwari"],
  },
  {
    name: "Rajbari",
    thanas: ["Rajbari Sadar", "Baliakandi", "Kalukhali", "Pangsha", "Goalanda"],
  },
  {
    name: "Bhola",
    thanas: [
      "Bhola Sadar",
      "Burhanuddin",
      "Char Fasson",
      "Daulatkhan",
      "Lalmohan",
      "Manpura",
      "Tazumuddin",
    ],
  },
  {
    name: "Dinajpur",
    thanas: [
      "Dinajpur Sadar",
      "Birampur",
      "Birganj",
      "Biral",
      "Bochaganj",
      "Chirirbandar",
      "Phulbari",
      "Ghoraghat",
      "Hakimpur",
      "Kaharole",
      "Khansama",
      "Nawabganj",
      "Parbatipur",
    ],
  },
  {
    name: "Faridpur",
    thanas: [
      "Faridpur Sadar",
      "Alfadanga",
      "Boalmari",
      "Char Bhadrasan",
      "Madhukhali",
      "Nagarkanda",
      "Bhanga",
      "Sadarpur",
      "Saltha",
    ],
  },
  {
    name: "Gaibandha",
    thanas: [
      "Gaibandha Sadar",
      "Palashbari",
      "Sadullapur",
      "Saghata",
      "Sundarganj",
      "Gobindaganj",
      "Fulchhari",
    ],
  },
  {
    name: "Habiganj",
    thanas: [
      "Habiganj Sadar",
      "Ajmiriganj",
      "Baniachong",
      "Lakhai",
      "Nabiganj",
      "Madhabpur",
      "Chunarughat",
      "Bahubal",
      "Shaistaganj",
    ],
  },
  {
    name: "Khagrachhari",
    thanas: [
      "Khagrachhari Sadar",
      "Lakshmichhari",
      "Dighinala",
      "Panchhari",
      "Mahalchhari",
      "Manikchhari",
      "Guimara",
      "Matiranga",
      "Ramgarh",
    ],
  },
  {
    name: "Kurigram",
    thanas: [
      "Kurigram Sadar",
      "Bhurungamari",
      "Nageshwari",
      "Phulbari",
      "Rajarhat",
      "Ulipur",
      "Chilmari",
      "Rowmari",
      "Char Rajibpur",
    ],
  },
  {
    name: "Lalmonirhat",
    thanas: [
      "Lalmonirhat Sadar",
      "Aditmari",
      "Hatibandha",
      "Patgram",
      "Kaliganj",
    ],
  },
  {
    name: "Madaripur",
    thanas: ["Madaripur Sadar", "Kalkini", "Rajoir", "Shibchar", "Dasar"],
  },
  {
    name: "Manikganj",
    thanas: [
      "Manikganj Sadar",
      "Singair",
      "Saturia",
      "Shibalaya",
      "Daulatpur",
      "Ghior",
      "Harirampur",
    ],
  },
  {
    name: "Meherpur",
    thanas: ["Meherpur Sadar", "Mujibnagar", "Gangni"],
  },
  {
    name: "Munshiganj",
    thanas: [
      "Munshiganj Sadar",
      "Lohajang",
      "Sirajdikhan",
      "Sreenagar",
      "Gazaria",
      "Tongibari",
    ],
  },
  {
    name: "Netrokona",
    thanas: [
      "Netrokona Sadar",
      "Purbadhala",
      "Atpara",
      "Mohanganj",
      "Kalmakanda",
      "Durgapur",
      "Khaliajuri",
      "Barhatta",
      "Kendua",
      "Madan",
    ],
  },
  {
    name: "Nilphamari",
    thanas: [
      "Nilphamari Sadar",
      "Jaldhaka",
      "Domar",
      "Saidpur",
      "Kishoreganj",
      "Dimla",
    ],
  },
  {
    name: "Noakhali",
    thanas: [
      "Noakhali Sadar",
      "Begumganj",
      "Chatkhil",
      "Hatiya",
      "Companiganj",
      "Subarnachar",
      "Senbagh",
      "Sonaimuri",
      "Kabirhat",
    ],
  },
  {
    name: "Pabna",
    thanas: [
      "Pabna Sadar",
      "Bera",
      "Santhia",
      "Chatmohar",
      "Faridpur",
      "Ishwardi",
      "Atgharia",
      "Sujanagar",
      "Bhangura",
    ],
  },
  {
    name: "Pirojpur",
    thanas: [
      "Pirojpur Sadar",
      "Bhandaria",
      "Kawkhali",
      "Mathbaria",
      "Nazirpur",
      "Nesarabad",
      "Indurkani",
    ],
  },
  {
    name: "Rangamati",
    thanas: [
      "Rangamati Sadar",
      "Baghaichhari",
      "Barkal",
      "Kaptai",
      "Kawkhali",
      "Naniarchar",
      "Rajasthali",
      "Belaichhari",
      "Jurachhari",
      "Langadu",
    ],
  },
  {
    name: "Shariatpur",
    thanas: [
      "Shariatpur Sadar",
      "Bhedarganj",
      "Damudya",
      "Naria",
      "Zanjira",
      "Gosairhat",
    ],
  },
  {
    name: "Sirajganj",
    thanas: [
      "Sirajganj Sadar",
      "Kazipur",
      "Raiganj",
      "Shahjadpur",
      "Tarash",
      "Ullahpara",
      "Chauhali",
      "Belkuchi",
      "Kamarkhanda",
    ],
  },
  {
    name: "Sunamganj",
    thanas: [
      "Sunamganj Sadar",
      "Bishwamvarpur",
      "Chhatak",
      "Derai",
      "Dharampasha",
      "Dowarabazar",
      "Jagannathpur",
      "Sullah",
      "Tahirpur",
      "Dakshin Sunamganj",
      "Jamalganj",
    ],
  },
];

const sampleDurations = [
  "1 Month",
  "2 Month's",
  "3 Month's",
  "4 Month's",
  "5 Month's",
  "6 Month's",
  "1 Year",
  "2 Year's",
  "3 Year's",
  "4 Year's",
];

const sampleMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "July",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
];
const sampleYears = [
  "1900",
  "1901",
  "1902",
  "1903",
  "1904",
  "1905",
  "1906",
  "1907",
  "1908",
  "1909",
  "1910",
  "1911",
  "1912",
  "1913",
  "1914",
  "1915",
  "1916",
  "1917",
  "1918",
  "1919",
  "1920",
  "1921",
  "1922",
  "1923",
  "1924",
  "1925",
  "1926",
  "1927",
  "1928",
  "1929",
  "1930",
  "1931",
  "1932",
  "1933",
  "1934",
  "1935",
  "1936",
  "1937",
  "1938",
  "1939",
  "1940",
  "1941",
  "1942",
  "1943",
  "1944",
  "1945",
  "1946",
  "1947",
  "1948",
  "1949",
  "1950",
  "1951",
  "1952",
  "1953",
  "1954",
  "1955",
  "1956",
  "1957",
  "1958",
  "1959",
  "1960",
  "1961",
  "1962",
  "1963",
  "1964",
  "1965",
  "1966",
  "1967",
  "1968",
  "1969",
  "1970",
  "1971",
  "1972",
  "1973",
  "1974",
  "1975",
  "1976",
  "1977",
  "1978",
  "1979",
  "1980",
  "1981",
  "1982",
  "1983",
  "1984",
  "1985",
  "1986",
  "1987",
  "1988",
  "1989",
  "1990",
  "1991",
  "1992",
  "1993",
  "1994",
  "1995",
  "1996",
  "1997",
  "1998",
  "1999",
  "2000",
  "2001",
  "2002",
  "2003",
  "2004",
  "2005",
  "2006",
  "2007",
  "2008",
  "2009",
  "2010",
  "2011",
  "2012",
  "2013",
  "2014",
  "2015",
  "2016",
  "2017",
  "2018",
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
];

const sampleQualifications = ["No formal", "SSC", "HSC", "Diploma", "Graduate"];

export default function StudentForm() {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const currentUserEmail = user?.email;
  const [thanaOptions, setThanaOptions] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    motherName: "",
    dob: "",
    gender: "Male",
    passport: "",
    guardianPhone: "",
    studentAddress: "",
    district: "",
    thana: "",
    searchCourse: "",
    duration: "",
    year1: "",
    month1: "",
    year2: "",
    month2: "",
    educationQualification: "",
    institute: "",
    picture: null,
    BranchName: "",
    issueDate: "",
    // directorName: "",
    expireDate: "",
  });
  const [sampleCourses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get(
          "https://work-two-one.vercel.app/subjectAdder"
        );

        setCourses(response.data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  const { data: instituteData } = useQuery({
    queryKey: ["currentUserInfo", currentUserEmail],
    queryFn: async () => {
      const result = await axiosSecure.get(
        `/currentUserInfo?email=${currentUserEmail}`
      );
      return result.data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const branchId = instituteData?.currentUserData?.branchId;
  const instituteName = instituteData?.currentUserData?.instituteName;
  const directorName = instituteData?.currentUserData?.directorName;

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (files) {
      setFormData((p) => ({ ...p, [id]: files[0] }));
    } else {
      setFormData((p) => ({ ...p, [id]: value }));
      if (id === "district") {
        const found = sampleDistricts.find((d) => d.name === value);
        setThanaOptions(found ? found.thanas : []);
        setFormData((p) => ({ ...p, thana: "" }));
      }
    }
  };
  const handleCourseSearchChange = (e) => {
    const value = e.target.value;

    // 1. Update the formData with the current input value
    setFormData((prev) => ({ ...prev, searchCourse: value }));

    // 2. Filter logic: Only filter if there is input
    if (value.trim() === "") {
      setFilteredCourses([]);
      return;
    }

    // 3. Perform a case-insensitive filter
    const results = sampleCourses.filter((course) =>
      course.name.toLowerCase().includes(value.toLowerCase())
    );

    // 4. Update the filtered list
    setFilteredCourses(results);
  };
  const handleCourseSelect = (courseName) => {
    // 1. Set the form data to the selected course name
    setFormData((prev) => ({ ...prev, searchCourse: courseName }));

    // 2. Clear the filtered list to hide the dropdown
    setFilteredCourses([]);

    // You might also want to search for and pre-fill the Duration field here
    // based on the selected courseName.
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        branchId: branchId || "",
        institute: instituteName,
        directorName: directorName,
      };

      console.log("Payload sending:", payload);

      const res = await fetch("https://work-two-one.vercel.app/StudentsList", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Server response:", data);

      if (data.success) {
        Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text: "Student information saved successfully!",
          confirmButtonColor: "#4f46e5",
          background: "#1F2937",
          color: "#D1D5DB",
        });
        setFormData({
          studentName: "",
          fatherName: "",
          motherName: "",
          dob: "",
          gender: "",
          passport: "",
          guardianPhone: "",
          studentAddress: "",
          district: "",
          thana: "",
          searchCourse: "",
          duration: "",
          year1: "",
          month1: "",
          year2: "",
          month2: "",
          educationQualification: "",
          institute: instituteName,
          picture: null,
          BranchName: "",
          issueDate: "",
          directorName: directorName,
          expireDate: "",
        });
        setUploadedImageUrl("");
        setThanaOptions([]);
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Failed to save student",
          confirmButtonColor: "#4f46e5",
          background: "#1F2937",
          color: "#D1D5DB",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error submitting form",
        confirmButtonColor: "#4f46e5",
        background: "#1F2937",
        color: "#D1D5DB",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const inputClass =
    "w-full rounded-xl bg-gray-900 text-gray-100 border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition border-gray-700";
  const labelClass = "block text-sm text-gray-300 mb-1";
  const fileInputClass = `w-full text-sm text-gray-300 border rounded-xl px-3 py-2 bg-gray-900 cursor-pointer
                          file:mr-4 file:py-2 file:px-4
                          file:rounded-full file:border-0
                          file:text-sm file:font-semibold
                          file:bg-indigo-600 file:text-gray-100
                          hover:file:bg-indigo-700 transition-colors
                          border-gray-700`;

  const handleChangePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSubmitting(true);
    setUploadedImageUrl("");

    try {
      let imageUrl = "";
      if (file) {
        imageUrl = await uploadImageToImgBB(file);
        setUploadedImageUrl(imageUrl);
        setFormData((p) => ({ ...p, picture: imageUrl }));
        Swal.fire({
          icon: "success",
          title: "Image Uploaded",
          text: "Image has been successfully uploaded!",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          background: "#1F2937",
          color: "#D1D5DB",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An error occurred while uploading the image.",
        background: "#1F2937",
        color: "#D1D5DB",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-3">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative rounded-2xl px-10 py-10 shadow-lg hover:shadow-indigo-500/70 transition bg-white backdrop-blur-sm p-8 border border-gray-300"
        >
          <h1 className="text-2xl font-bold text-gray-900 text-center">
            Student Registration
          </h1>
          <p className="text-sm text-gray-600 text-center mt-1 mb-6">
            Fill the form below to register a new student
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Student Name
                </label>
                <input
                  id="studentName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Father's Name
                </label>
                <input
                  id="fatherName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.fatherName}
                  onChange={handleChange}
                />
              </motion.div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Mother's Name
                </label>
                <input
                  id="motherName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.motherName}
                  onChange={handleChange}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Student Address
                </label>
                <input
                  id="studentAddress"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.studentAddress}
                  onChange={handleChange}
                />
              </motion.div>
            </div>

            {/* Row 2 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dob"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.dob}
                  onChange={handleChange}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Gender
                </label>
                <select
                  id="gender"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </motion.div>
            </div>
            {/* Row 3 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Passport/NID
                </label>
                <input
                  id="passport"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.passport}
                  onChange={handleChange}
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Guardian Phone
                </label>
                <input
                  id="guardianPhone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                />
              </motion.div>
            </div>
            {/* Row 4 (Empty in original) */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* <motion.div variants={itemVariants}>
                <label className={labelClass}>Institute</label>

                <input
                  id="institute"
                  className={inputClass}
                  value={instituteName}
                 
                />
              </motion.div> */}
            </div>
            {/* Row 5 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  District
                </label>
                <select
                  id="district"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.district}
                  onChange={handleChange}
                >
                  <option value="">Select District</option>
                  {sampleDistricts.map((d, index) => (
                    <option key={index}>{d.name}</option>
                  ))}
                </select>
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Thana
                </label>
                <select
                  id="thana"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.thana}
                  onChange={handleChange}
                >
                  <option value="">Select Thana</option>
                  {thanaOptions.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </motion.div>
            </div>
            {/* Row 6 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants} className="relative">
                {" "}
                {/* Added relative for dropdown positioning */}
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Course
                </label>
                {/* Regular input field for typing/autocomplete */}
                <input
                  id="searchCourse"
                  placeholder="Type course name..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.searchCourse}
                  onChange={handleCourseSearchChange}
                />
                {/* Conditional Suggestion Dropdown */}
                {formData.searchCourse && filteredCourses.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 max-h-48 overflow-y-auto rounded-lg bg-gray-50 border border-indigo-500 shadow-xl shadow-indigo-500/30">
                    {filteredCourses.map((course, index) => (
                      <div
                        key={index}
                        // onClick handler to select the course
                        onClick={() => handleCourseSelect(course.name)}
                        className="px-4 py-2 cursor-pointer text-gray-900 hover:bg-indigo-600 hover:text-white transition duration-150"
                      >
                        {course.name}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Duration
                </label>
                <select
                  id="duration"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.duration}
                  onChange={handleChange}
                >
                  <option value="">Select Duration</option>
                  {sampleDurations.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </motion.div>
            </div>
            {/* Row 7 - New Session Fields */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Year 1 and Month 1 */}
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Start Year
                  </label>
                  <select
                    id="year1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                    value={formData.year1}
                    onChange={handleChange}
                  >
                    <option value="">Select Year</option>
                    {sampleYears.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    Start Month
                  </label>
                  <select
                    id="month1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                    value={formData.month1}
                    onChange={handleChange}
                  >
                    <option value="">Select Month</option>
                    {sampleMonths.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </motion.div>
              </div>

              {/* Year 2 and Month 2 */}
              <div className="grid md:grid-cols-2 gap-4">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    End Year
                  </label>
                  <select
                    id="year2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                    value={formData.year2}
                    onChange={handleChange}
                  >
                    <option value="">Select Year</option>
                    {sampleYears.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-900 mb-1">
                    End Month
                  </label>
                  <select
                    id="month2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                    value={formData.month2}
                    onChange={handleChange}
                  >
                    <option value="">Select Month</option>
                    {sampleMonths.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </motion.div>
              </div>
            </div>
            {/* Row 8 */}
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Education Qualification
                </label>
                <select
                  id="educationQualification"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.educationQualification}
                  onChange={handleChange}
                >
                  <option value="">Select Qualification</option>
                  {sampleQualifications.map((q) => (
                    <option key={q}>{q}</option>
                  ))}
                </select>
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Picture
                </label>
                <input
                  type="file"
                  id="picture"
                  accept="image/*"
                  // Note: file inputs are hard to style consistently, this is an approximation for light mode
                  className="block w-full text-sm text-gray-900
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-indigo-50 file:text-indigo-600
                    hover:file:bg-indigo-100"
                  onChange={handleChangePhoto}
                />
                {uploadedImageUrl && (
                  <img
                    src={uploadedImageUrl}
                    alt="Preview"
                    className="mt-2 w-24 h-24 object-cover rounded-full border border-gray-400"
                  />
                )}
              </motion.div>
            </div>
            {/* Row 9 */}
            <p className="text-center text-gray-900">ID Card Information</p>
            <hr className="border-t border-indigo-400 my-4"></hr>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Join Date
                </label>
                <input
                  type="date"
                  id="issueDate"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.issueDate}
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-900 mb-1">
                  Expire Date
                </label>
                <input
                  type="date"
                  id="expireDate"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 text-gray-900 bg-white shadow-sm"
                  value={formData.expireDate}
                  onChange={handleChange}
                />
              </motion.div>
            </div>

            {/* Row 10 */}
            <div className="grid md:grid-cols-2 gap-4"></div>

            <motion.div variants={itemVariants} className="text-center pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 disabled:opacity-50 transition"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
