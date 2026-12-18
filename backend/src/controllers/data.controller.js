// ─────────────────────────────────────────────
// Data Controller — Airports & Destinations
// Serves location data via API (no hardcoding)
// ─────────────────────────────────────────────

const AIRPORTS = [
  {
    id: "amd",
    code: "AMD",
    name: "Sardar Vallabhbhai Patel International Airport",
    city: "Ahmedabad",
    lat: 23.0772,
    lng: 72.6347,
  },
  {
    id: "atq",
    code: "ATQ",
    name: "Sri Guru Ram Dass Jee International Airport",
    city: "Amritsar",
    lat: 31.7096,
    lng: 74.7973,
  },
  {
    id: "blr",
    code: "BLR",
    name: "Kempegowda International Airport",
    city: "Bengaluru",
    lat: 13.1986,
    lng: 77.7066,
  },
  {
    id: "bhp",
    code: "BHO",
    name: "Raja Bhoj Airport",
    city: "Bhopal",
    lat: 23.2875,
    lng: 77.3374,
  },
  {
    id: "bbi",
    code: "BBI",
    name: "Biju Patnaik International Airport",
    city: "Bhubaneswar",
    lat: 20.2444,
    lng: 85.8178,
  },
  {
    id: "bom",
    code: "BOM",
    name: "Chhatrapati Shivaji Maharaj International Airport",
    city: "Mumbai",
    lat: 19.0896,
    lng: 72.8656,
  },
  {
    id: "cjb",
    code: "CJB",
    name: "Coimbatore International Airport",
    city: "Coimbatore",
    lat: 11.03,
    lng: 77.0434,
  },
  {
    id: "ccu",
    code: "CCU",
    name: "Netaji Subhas Chandra Bose International Airport",
    city: "Kolkata",
    lat: 22.652,
    lng: 88.4463,
  },
  {
    id: "cok",
    code: "COK",
    name: "Cochin International Airport",
    city: "Kochi",
    lat: 10.152,
    lng: 76.4019,
  },
  {
    id: "del",
    code: "DEL",
    name: "Indira Gandhi International Airport",
    city: "Delhi",
    lat: 28.5562,
    lng: 77.1,
  },
  {
    id: "ded",
    code: "DED",
    name: "Dehradun Airport",
    city: "Dehradun",
    lat: 30.1897,
    lng: 78.1803,
  },
  {
    id: "gau",
    code: "GAU",
    name: "Lokpriya Gopinath Bordoloi International Airport",
    city: "Guwahati",
    lat: 26.1061,
    lng: 91.5859,
  },
  {
    id: "goi",
    code: "GOI",
    name: "Dabolim Airport",
    city: "Goa",
    lat: 15.3808,
    lng: 73.8314,
  },
  {
    id: "hyd",
    code: "HYD",
    name: "Rajiv Gandhi International Airport",
    city: "Hyderabad",
    lat: 17.2403,
    lng: 78.4294,
  },
  {
    id: "imf",
    code: "IMF",
    name: "Imphal International Airport",
    city: "Imphal",
    lat: 24.7599,
    lng: 93.8967,
  },
  {
    id: "idr",
    code: "IDR",
    name: "Devi Ahilya Bai Holkar Airport",
    city: "Indore",
    lat: 22.7218,
    lng: 75.8011,
  },
  {
    id: "jai",
    code: "JAI",
    name: "Jaipur International Airport",
    city: "Jaipur",
    lat: 26.8242,
    lng: 75.8122,
  },
  {
    id: "jdh",
    code: "JDH",
    name: "Jodhpur Airport",
    city: "Jodhpur",
    lat: 26.2511,
    lng: 73.0489,
  },
  {
    id: "knu",
    code: "KNU",
    name: "Kanpur Airport",
    city: "Kanpur",
    lat: 26.4043,
    lng: 80.41,
  },
  {
    id: "ixc",
    code: "IXC",
    name: "Chandigarh International Airport",
    city: "Chandigarh",
    lat: 30.6735,
    lng: 76.7885,
  },
  {
    id: "ixb",
    code: "IXB",
    name: "Bagdogra International Airport",
    city: "Siliguri",
    lat: 26.6812,
    lng: 88.3286,
  },
  {
    id: "ixr",
    code: "IXR",
    name: "Birsa Munda Airport",
    city: "Ranchi",
    lat: 23.3143,
    lng: 85.3217,
  },
  {
    id: "lko",
    code: "LKO",
    name: "Chaudhary Charan Singh International Airport",
    city: "Lucknow",
    lat: 26.7606,
    lng: 80.8893,
  },
  {
    id: "maa",
    code: "MAA",
    name: "Chennai International Airport",
    city: "Chennai",
    lat: 12.9941,
    lng: 80.1709,
  },
  {
    id: "ixm",
    code: "IXM",
    name: "Madurai International Airport",
    city: "Madurai",
    lat: 9.8352,
    lng: 78.093,
  },
  {
    id: "nag",
    code: "NAG",
    name: "Dr. Babasaheb Ambedkar International Airport",
    city: "Nagpur",
    lat: 21.0919,
    lng: 79.0472,
  },
  {
    id: "pat",
    code: "PAT",
    name: "Jay Prakash Narayan International Airport",
    city: "Patna",
    lat: 25.5913,
    lng: 85.088,
  },
  {
    id: "pnq",
    code: "PNQ",
    name: "Pune Airport",
    city: "Pune",
    lat: 18.5818,
    lng: 73.9197,
  },
  {
    id: "rpr",
    code: "RPR",
    name: "Swami Vivekananda Airport",
    city: "Raipur",
    lat: 21.1804,
    lng: 81.7388,
  },
  {
    id: "sxr",
    code: "SXR",
    name: "Sheikh ul-Alam International Airport",
    city: "Srinagar",
    lat: 33.9871,
    lng: 74.7742,
  },
  {
    id: "stv",
    code: "STV",
    name: "Surat Airport",
    city: "Surat",
    lat: 21.1141,
    lng: 72.7418,
  },
  {
    id: "trv",
    code: "TRV",
    name: "Trivandrum International Airport",
    city: "Thiruvananthapuram",
    lat: 8.4821,
    lng: 76.9201,
  },
  {
    id: "tir",
    code: "TRZ",
    name: "Tiruchirappalli International Airport",
    city: "Tiruchirappalli",
    lat: 10.7654,
    lng: 78.7097,
  },
  {
    id: "vns",
    code: "VNS",
    name: "Lal Bahadur Shastri International Airport",
    city: "Varanasi",
    lat: 25.4524,
    lng: 82.8593,
  },
  {
    id: "vtz",
    code: "VTZ",
    name: "Visakhapatnam International Airport",
    city: "Visakhapatnam",
    lat: 17.7212,
    lng: 83.2245,
  },
];

const DESTINATIONS = {
  maa: [
    {
      address: "T. Nagar",
      fullAddress: "T. Nagar, Chennai",
      lat: 13.0418,
      lng: 80.2341,
    },
    {
      address: "Anna Nagar",
      fullAddress: "Anna Nagar, Chennai",
      lat: 13.085,
      lng: 80.2101,
    },
    {
      address: "Velachery",
      fullAddress: "Velachery, Chennai",
      lat: 12.9815,
      lng: 80.218,
    },
    {
      address: "Adyar",
      fullAddress: "Adyar, Chennai",
      lat: 13.0063,
      lng: 80.2574,
    },
    {
      address: "Mylapore",
      fullAddress: "Mylapore, Chennai",
      lat: 13.0368,
      lng: 80.2676,
    },
    {
      address: "Guindy",
      fullAddress: "Guindy, Chennai",
      lat: 13.0067,
      lng: 80.2206,
    },
    {
      address: "Tambaram",
      fullAddress: "Tambaram, Chennai",
      lat: 12.9249,
      lng: 80.1,
    },
    {
      address: "OMR Thoraipakkam",
      fullAddress: "Thoraipakkam, OMR",
      lat: 12.93,
      lng: 80.2287,
    },
  ],
  del: [
    {
      address: "Connaught Place",
      fullAddress: "CP, New Delhi",
      lat: 28.6315,
      lng: 77.2167,
    },
    {
      address: "Dwarka",
      fullAddress: "Dwarka, Delhi",
      lat: 28.5921,
      lng: 77.046,
    },
    {
      address: "Gurugram",
      fullAddress: "Gurugram, Haryana",
      lat: 28.4595,
      lng: 77.0266,
    },
    {
      address: "Noida Sec 18",
      fullAddress: "Sector 18, Noida",
      lat: 28.5706,
      lng: 77.3219,
    },
    {
      address: "Karol Bagh",
      fullAddress: "Karol Bagh, Delhi",
      lat: 28.6519,
      lng: 77.1909,
    },
    {
      address: "Saket",
      fullAddress: "Saket, New Delhi",
      lat: 28.5244,
      lng: 77.2066,
    },
    {
      address: "Vasant Kunj",
      fullAddress: "Vasant Kunj, Delhi",
      lat: 28.52,
      lng: 77.154,
    },
    {
      address: "Hauz Khas",
      fullAddress: "Hauz Khas, Delhi",
      lat: 28.5494,
      lng: 77.2001,
    },
  ],
  bom: [
    {
      address: "Bandra",
      fullAddress: "Bandra West, Mumbai",
      lat: 19.0596,
      lng: 72.8295,
    },
    {
      address: "Andheri",
      fullAddress: "Andheri, Mumbai",
      lat: 19.1197,
      lng: 72.8464,
    },
    {
      address: "Colaba",
      fullAddress: "Colaba, Mumbai",
      lat: 18.9067,
      lng: 72.8147,
    },
    {
      address: "Powai",
      fullAddress: "Powai, Mumbai",
      lat: 19.1176,
      lng: 72.906,
    },
    {
      address: "Juhu",
      fullAddress: "Juhu, Mumbai",
      lat: 19.0883,
      lng: 72.8264,
    },
    {
      address: "Thane",
      fullAddress: "Thane, Maharashtra",
      lat: 19.2183,
      lng: 72.9781,
    },
    {
      address: "Navi Mumbai",
      fullAddress: "Vashi, Navi Mumbai",
      lat: 19.0771,
      lng: 72.9986,
    },
    {
      address: "Worli",
      fullAddress: "Worli, Mumbai",
      lat: 19.0176,
      lng: 72.815,
    },
  ],
  blr: [
    {
      address: "MG Road",
      fullAddress: "MG Road, Bangalore",
      lat: 12.9716,
      lng: 77.6194,
    },
    {
      address: "Whitefield",
      fullAddress: "Whitefield, Bangalore",
      lat: 12.9698,
      lng: 77.75,
    },
    {
      address: "Koramangala",
      fullAddress: "Koramangala, Bangalore",
      lat: 12.9352,
      lng: 77.6245,
    },
    {
      address: "Electronic City",
      fullAddress: "Electronic City, Bangalore",
      lat: 12.8399,
      lng: 77.6809,
    },
    {
      address: "Indiranagar",
      fullAddress: "Indiranagar, Bangalore",
      lat: 12.9716,
      lng: 77.6412,
    },
    {
      address: "HSR Layout",
      fullAddress: "HSR Layout, Bangalore",
      lat: 12.9116,
      lng: 77.6389,
    },
    {
      address: "Jayanagar",
      fullAddress: "Jayanagar, Bangalore",
      lat: 12.9308,
      lng: 77.5838,
    },
    {
      address: "Hebbal",
      fullAddress: "Hebbal, Bangalore",
      lat: 13.0358,
      lng: 77.597,
    },
  ],
  hyd: [
    {
      address: "Hitech City",
      fullAddress: "Hitech City, Hyderabad",
      lat: 17.4435,
      lng: 78.3772,
    },
    {
      address: "Banjara Hills",
      fullAddress: "Banjara Hills, Hyderabad",
      lat: 17.4107,
      lng: 78.4439,
    },
    {
      address: "Gachibowli",
      fullAddress: "Gachibowli, Hyderabad",
      lat: 17.4401,
      lng: 78.3489,
    },
    {
      address: "Secunderabad",
      fullAddress: "Secunderabad, Hyderabad",
      lat: 17.4399,
      lng: 78.4983,
    },
    {
      address: "Jubilee Hills",
      fullAddress: "Jubilee Hills, Hyderabad",
      lat: 17.4325,
      lng: 78.4073,
    },
    {
      address: "Madhapur",
      fullAddress: "Madhapur, Hyderabad",
      lat: 17.4484,
      lng: 78.3908,
    },
    {
      address: "Kukatpally",
      fullAddress: "Kukatpally, Hyderabad",
      lat: 17.4948,
      lng: 78.3996,
    },
    {
      address: "Charminar",
      fullAddress: "Charminar, Hyderabad",
      lat: 17.3616,
      lng: 78.4747,
    },
  ],
  ccu: [
    {
      address: "Park Street",
      fullAddress: "Park Street, Kolkata",
      lat: 22.5551,
      lng: 88.3528,
    },
    {
      address: "Salt Lake",
      fullAddress: "Salt Lake City, Kolkata",
      lat: 22.5809,
      lng: 88.417,
    },
    {
      address: "Howrah",
      fullAddress: "Howrah, Kolkata",
      lat: 22.5958,
      lng: 88.2636,
    },
    {
      address: "New Town",
      fullAddress: "New Town, Kolkata",
      lat: 22.5935,
      lng: 88.4847,
    },
    {
      address: "Esplanade",
      fullAddress: "Esplanade, Kolkata",
      lat: 22.5645,
      lng: 88.3527,
    },
    {
      address: "Ballygunge",
      fullAddress: "Ballygunge, Kolkata",
      lat: 22.527,
      lng: 88.3651,
    },
    {
      address: "Gariahat",
      fullAddress: "Gariahat, Kolkata",
      lat: 22.5189,
      lng: 88.368,
    },
    {
      address: "Rajarhat",
      fullAddress: "Rajarhat, Kolkata",
      lat: 22.6063,
      lng: 88.45,
    },
  ],
};

/**
 * GET /data/airports
 */
exports.getAirports = (req, res) => {
  res.json({ airports: AIRPORTS });
};

/**
 * GET /data/destinations/:airportId
 */
exports.getDestinations = (req, res) => {
  const { airportId } = req.params;
  const destinations = DESTINATIONS[airportId];

  if (!destinations) {
    return res.json({ airportId, destinations: [] });
  }

  res.json({ airportId, destinations });
};

/**
 * GET /data/destinations
 * Returns all destinations grouped by airport
 */
exports.getAllDestinations = (req, res) => {
  res.json({ destinations: DESTINATIONS });
};
