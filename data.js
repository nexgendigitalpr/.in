window.NEXGEN_DATA = {
  hyderabad: {
    corporations: {
      "CMC (Cyberabad Municipal Corporation)": [
        "Ibrahimpatnam", "Lal Bahadur Nagar", "Maheshwaram", "Patancheru", "Rajendranagar", "Serilingampally"
      ],
      "GHMC (Greater Hyderabad Municipal Corporation)": [
        "Amberpet", "Bahadurpura", "Chandrayangutta", "Charminar", "Goshamahal",
        "Jubilee Hills", "Karwan", "Khairatabad", "Malakpet", "Musheerabad",
        "Nampally", "Sanathnagar", "Secunderabad", "Secunderabad Cantonment (SC)", "Yakutpura"
      ],
      "MMC (Malkajgiri Municipal Corporation)": [
        "Alwal", "Kukatpally", "Malkajgiri", "Medchal", "Quthbullapur", "Uppal"
      ]
    }
  },

  telangana: {
    parliaments: [
      "Adilabad (ST)", "Bhongir", "Chevella", "Hyderabad", "Karimnagar", "Khammam",
      "Mahabubabad (ST)", "Mahbubnagar", "Malkajgiri", "Medak", "Nagarkurnool (SC)",
      "Nalgonda", "Nizamabad", "Peddapalle (SC)", "Secunderabad", "Warangal (SC)", "Zahirabad"
    ],
    // District -> Assembly Constituencies (Strict Filtering)
    districtAssemblies: {
      "Adilabad": ["Adilabad", "Boath (ST)"],
      "Bhadradri Kothagudem": ["Aswaraopeta (ST)", "Bhadrachalam (ST)", "Kothagudem", "Pinapaka (ST)", "Yellandu (ST)"],
      "Hanumakonda": ["Parkal", "Warangal West", "Wardhannapet (SC)"],
      "Hyderabad": [
        "Amberpet", "Bahadurpura", "Chandrayangutta", "Charminar", "Goshamahal",
        "Jubilee Hills", "Karwan", "Khairatabad", "Malakpet", "Musheerabad",
        "Nampally", "Sanathnagar", "Secunderabad", "Secunderabad Cantonment (SC)", "Yakutpura"
      ],
      "Jagtial": ["Dharmapuri (SC)", "Jagtial", "Koratla"],
      "Jangaon": ["Ghanpur Station (SC)", "Jangaon", "Palakurthi"],
      "Jayashankar Bhupalpally": ["Bhupalpalle"],
      "Jogulamba Gadwal": ["Alampur (SC)", "Gadwal"],
      "Kamareddy": ["Banswada", "Jukkal (SC)", "Kamareddy", "Yellareddy"],
      "Karimnagar": ["Choppadandi (SC)", "Huzurabad", "Karimnagar", "Manakondur (SC)"],
      "Khammam": ["Khammam", "Madhira (SC)", "Palair", "Sathupalle (SC)", "Wyra (ST)"],
      "Kumuram Bheem Asifabad": ["Asifabad (ST)", "Sirpur"],
      "Mahabubabad": ["Dornakal (ST)", "Mahabubabad (ST)"],
      "Mahabubnagar": ["Devarkadra", "Jadcherla", "Mahbubnagar"],
      "Mancherial": ["Bellampalli (SC)", "Chennur (SC)", "Mancherial"],
      "Medak": ["Medak", "Narsapur"],
      "Medchal-Malkajgiri": ["Kukatpally", "Malkajgiri", "Medchal", "Quthbullapur", "Uppal"],
      "Mulugu": ["Mulug (ST)"],
      "Nagarkurnool": ["Achampet (SC)", "Kalwakurthy", "Kollapur", "Nagarkurnool"],
      "Nalgonda": ["Devarakonda (ST)", "Miryalaguda", "Munugode", "Nagarjuna Sagar", "Nakrekal (SC)", "Nalgonda"],
      "Narayanpet": ["Makthal", "Narayanpet"],
      "Nirmal": ["Khanapur (ST)", "Mudhole", "Nirmal"],
      "Nizamabad": ["Armur", "Balkonda", "Bodhan", "Nizamabad Rural", "Nizamabad Urban"],
      "Peddapalli": ["Manthani", "Peddapalle", "Ramagundam"],
      "Rajanna Sircilla": ["Sircilla", "Vemulawada"],
      "Rangareddy": ["Chevella (SC)", "Ibrahimpatnam", "Lal Bahadur Nagar", "Maheshwaram", "Rajendranagar", "Serilingampally", "Shadnagar"],
      "Sangareddy": ["Andole (SC)", "Narayankhed", "Patancheru", "Sangareddy", "Zahirabad (SC)"],
      "Siddipet": ["Dubbak", "Gajwel", "Husnabad", "Siddipet"],
      "Suryapet": ["Huzurnagar", "Kodad", "Suryapet", "Thungathurthi (SC)"],
      "Vikarabad": ["Kodangal", "Pargi", "Tandur", "Vikarabad (SC)"],
      "Wanaparthy": ["Wanaparthy"],
      "Warangal": ["Narsampet", "Warangal East"],
      "Yadadri Bhuvanagiri": ["Alair", "Bhongir"]
    },
    // Only Districts that have Municipal Corporations
    corporations: {
      "Hanumakonda": {
        "GWMC (Greater Warangal Municipal Corporation)": ["Parkal", "Warangal West", "Wardhannapet (SC)"]
      },
      "Hyderabad": {
        "GHMC (Greater Hyderabad Municipal Corporation)": [
          "Amberpet", "Bahadurpura", "Chandrayangutta", "Charminar", "Goshamahal",
          "Jubilee Hills", "Karwan", "Khairatabad", "Malakpet", "Musheerabad",
          "Nampally", "Sanathnagar", "Secunderabad", "Secunderabad Cantonment (SC)", "Yakutpura"
        ]
      },
      "Karimnagar": {
        "Karimnagar Municipal Corporation": ["Karimnagar"]
      },
      "Khammam": {
        "Khammam Municipal Corporation": ["Khammam"]
      },
      "Medchal-Malkajgiri": {
        "Boduppal Municipal Corporation": ["Uppal"],
        "Jawaharnagar Municipal Corporation": ["Medchal"],
        "Nizampet Municipal Corporation": ["Quthbullapur"],
        "Peerzadiguda Municipal Corporation": ["Uppal"]
      },
      "Nizamabad": {
        "Nizamabad Municipal Corporation": ["Nizamabad Rural", "Nizamabad Urban"]
      },
      "Peddapalli": {
        "Ramagundam Municipal Corporation": ["Ramagundam"]
      },
      "Rangareddy": {
        "Badangpet Municipal Corporation": ["Maheshwaram"],
        "Bandlaguda Jagir Municipal Corporation": ["Rajendranagar"],
        "Meerpet Municipal Corporation": ["Maheshwaram"]
      },
      "Warangal": {
        "GWMC (Greater Warangal Municipal Corporation)": ["Warangal East"]
      }
    },
    // Only Districts that have Municipalities
    municipalities: {
      "Adilabad": { "Adilabad Municipality": ["Adilabad"] },
      "Bhadradri Kothagudem": { "Kothagudem Municipality": ["Kothagudem"], "Palwancha Municipality": ["Kothagudem"], "Yellandu Municipality": ["Yellandu (ST)"] },
      "Jagtial": { "Dharmapuri Municipality": ["Dharmapuri (SC)"], "Jagtial Municipality": ["Jagtial"], "Koratla Municipality": ["Koratla"], "Metpally Municipality": ["Koratla"] },
      "Jangaon": { "Jangaon Municipality": ["Jangaon"] },
      "Jayashankar Bhupalpally": { "Bhupalpally Municipality": ["Bhupalpalle"] },
      "Jogulamba Gadwal": { "Gadwal Municipality": ["Gadwal"], "Alampur Municipality": ["Alampur (SC)"] },
      "Kamareddy": { "Banswada Municipality": ["Banswada"], "Kamareddy Municipality": ["Kamareddy"], "Yellareddy Municipality": ["Yellareddy"] },
      "Karimnagar": { "Huzurabad Municipality": ["Huzurabad"], "Jammikunta Municipality": ["Huzurabad"] },
      "Khammam": { "Madhira Municipality": ["Madhira (SC)"], "Sathupalli Municipality": ["Sathupalle (SC)"], "Wyra Municipality": ["Wyra (ST)"] },
      "Kumuram Bheem Asifabad": { "Kagaznagar Municipality": ["Sirpur"] },
      "Mahabubabad": { "Dornakal Municipality": ["Dornakal (ST)"], "Mahabubabad Municipality": ["Mahabubabad (ST)"] },
      "Mahabubnagar": { "Jadcherla Municipality": ["Jadcherla"], "Mahabubnagar Municipality": ["Mahbubnagar"] },
      "Mancherial": { "Bellampalli Municipality": ["Bellampalli (SC)"], "Chennur Municipality": ["Chennur (SC)"], "Mancherial Municipality": ["Mancherial"] },
      "Medak": { "Medak Municipality": ["Medak"], "Narsapur Municipality": ["Narsapur"] },
      "Nagarkurnool": { "Kalwakurthy Municipality": ["Kalwakurthy"], "Kollapur Municipality": ["Kollapur"], "Nagarkurnool Municipality": ["Nagarkurnool"] },
      "Nalgonda": { "Devarakonda Municipality": ["Devarakonda (ST)"], "Miryalaguda Municipality": ["Miryalaguda"], "Nalgonda Municipality": ["Nalgonda"], "Nakrekal Municipality": ["Nakrekal (SC)"] },
      "Narayanpet": { "Makthal Municipality": ["Makthal"], "Narayanpet Municipality": ["Narayanpet"] },
      "Nirmal": { "Bhainsa Municipality": ["Mudhole"], "Khanapur Municipality": ["Khanapur (ST)"], "Nirmal Municipality": ["Nirmal"] },
      "Nizamabad": { "Armoor Municipality": ["Armur"], "Bodhan Municipality": ["Bodhan"] },
      "Peddapalli": { "Manthani Municipality": ["Manthani"], "Peddapalli Municipality": ["Peddapalle"] },
      "Rajanna Sircilla": { "Sircilla Municipality": ["Sircilla"], "Vemulawada Municipality": ["Vemulawada"] },
      "Rangareddy": { "Ibrahimpatnam Municipality": ["Ibrahimpatnam"], "Shadnagar Municipality": ["Shadnagar"] },
      "Sangareddy": { "Narayankhed Municipality": ["Narayankhed"], "Sangareddy Municipality": ["Sangareddy"], "Zahirabad Municipality": ["Zahirabad (SC)"] },
      "Siddipet": { "Dubbak Municipality": ["Dubbak"], "Gajwel Municipality": ["Gajwel"], "Husnabad Municipality": ["Husnabad"], "Siddipet Municipality": ["Siddipet"] },
      "Suryapet": { "Huzurnagar Municipality": ["Huzurnagar"], "Kodad Municipality": ["Kodad"], "Suryapet Municipality": ["Suryapet"] },
      "Vikarabad": { "Kodangal Municipality": ["Kodangal"], "Pargi Municipality": ["Pargi"], "Tandur Municipality": ["Tandur"], "Vikarabad Municipality": ["Vikarabad (SC)"] },
      "Wanaparthy": { "Wanaparthy Municipality": ["Wanaparthy"] },
      "Warangal": { "Narsampet Municipality": ["Narsampet"] },
      "Yadadri Bhuvanagiri": { "Alair Municipality": ["Alair"], "Bhongir Municipality": ["Bhongir"], "Choutuppal Municipality": ["Munugode"] }
    },
    // Sample mandals mapped to Assembly Constituencies (easily expandable)
    assemblyMandals: {
      "Jangaon": ["Bachannapet", "Chilpur", "Devaruppula", "Jangaon", "Narmetta", "Raghunathpally", "Tharigoppula"],
      "Ghanpur Station (SC)": ["Dharmasagar", "Ghanpur (Station)", "Lingalaghanpur", "Raghunathpally", "Zaffergadh"],
      "Palakurthi": ["Devaruppula", "Kodakandla", "Palakurthi", "Peddavangara", "Raiparthy", "Thorrur"],
      "Uppal": ["Kapra", "Uppal"],
      "Medchal": ["Ghatkesar", "Keesara", "Medchal", "Shamirpet"],
      "Malkajgiri": ["Alwal", "Malkajgiri"]
    }
  },

  andhrapradesh: {
    parliaments: [
      "Amalapuram (SC)", "Anakapalle", "Anantapur", "Araku (ST)", "Bapatla (SC)",
      "Chittoor (SC)", "Eluru", "Guntur", "Hindupur", "Kadapa", "Kakinada", "Kurnool",
      "Machilipatnam", "Nandyal", "Narasapuram", "Narasaraopet", "Nellore", "Ongole",
      "Rajahmundry", "Rajampet", "Srikakulam", "Tirupati (SC)", "Vijayawada",
      "Visakhapatnam", "Vizianagaram"
    ],
    districtAssemblies: {
      "Alluri Sitharama Raju": ["Araku Valley (ST)", "Paderu (ST)", "Rampachodavaram (ST)"],
      "Anakapalli": ["Anakapalle", "Chodavaram", "Elamanchili", "Madugula", "Narsipatnam", "Payakaraopet (SC)", "Pendurthi"],
      "Anantapur": ["Anantapur Urban", "Guntakal", "Kalyandurg", "Raptadu", "Rayadurg", "Singanamala (SC)", "Tadpatri", "Uravakonda"],
      "Annamayya": ["Kodur (SC)", "Madanapalle", "Pileru", "Rajampet", "Rayachoti", "Thamballapalle"],
      "Bapatla": ["Addanki", "Bapatla", "Chirala", "Parchur", "Repalle", "Vemuru (SC)"],
      "Chittoor": ["Chittoor", "Gangadhara Nellore (SC)", "Kuppam", "Nagari", "Palamaner", "Punganur", "Puthalapattu (SC)"],
      "Dr. B.R. Ambedkar Konaseema": ["Amalapuram (SC)", "Gannavaram (SC)", "Kothapeta", "Mandapeta", "Mummidivaram", "Ramachandrapuram", "Razole (SC)"],
      "East Godavari": ["Anaparthy", "Gopalapuram (SC)", "Kovvur (SC)", "Nidadavole", "Rajahmundry City", "Rajahmundry Rural", "Rajanagaram"],
      "Eluru": ["Chintalapudi (SC)", "Denduluru", "Eluru", "Kaikalur", "Nuzvid", "Polavaram (ST)", "Unguturu"],
      "Guntur": ["Guntur East", "Guntur West", "Mangalagiri", "Ponnur", "Prathipadu (SC)", "Tadikonda (SC)", "Tenali"],
      "Kakinada": ["Jaggampeta", "Kakinada City", "Kakinada Rural", "Peddapuram", "Pithapuram", "Prathipadu", "Tuni"],
      "Krishna": ["Avanigadda", "Gannavaram", "Gudivada", "Machilipatnam", "Pamarru (SC)", "Pedana", "Penamaluru"],
      "Kurnool": ["Adoni", "Alur", "Kodumur (SC)", "Kurnool", "Mantralayam", "Pattikonda", "Yemmiganur"],
      "Nandyal": ["Allagadda", "Banaganapalle", "Dhone", "Nandikotkur (SC)", "Nandyal", "Panyam", "Srisailam"],
      "NTR": ["Jaggayyapeta", "Mylavaram", "Nandigama (SC)", "Tiruvuru (SC)", "Vijayawada Central", "Vijayawada East", "Vijayawada West"],
      "Palnadu": ["Chilakaluripet", "Gurazala", "Macherla", "Narasaraopet", "Pedakurapadu", "Sattenapalli", "Vinukonda"],
      "Parvathipuram Manyam": ["Kurupam (ST)", "Palakonda (ST)", "Parvathipuram (SC)", "Salur (ST)"],
      "Prakasam": ["Darsi", "Giddalur", "Kanigiri", "Kondapi (SC)", "Markapuram", "Ongole", "Santhanuthalapadu (SC)", "Yerragondapalem (SC)"],
      "Sri Potti Sriramulu Nellore": ["Atmakur", "Kandukur", "Kavali", "Kovur", "Nellore City", "Nellore Rural", "Sarvepalli", "Udayagiri"],
      "Sri Sathya Sai": ["Dharmavaram", "Hindupur", "Kadiri", "Madakasira (SC)", "Penukonda", "Puttaparthi"],
      "Srikakulam": ["Amadalavalasa", "Etcherla", "Ichchapuram", "Narasannapeta", "Palasa", "Pathapatnam", "Srikakulam", "Tekkali"],
      "Tirupati": ["Chandragiri", "Gudur (SC)", "Satyavedu (SC)", "Srikalahasti", "Sullurpeta (SC)", "Tirupati", "Venkatagiri"],
      "Visakhapatnam": ["Bhimili", "Gajuwaka", "Visakhapatnam East", "Visakhapatnam North", "Visakhapatnam South", "Visakhapatnam West"],
      "Vizianagaram": ["Bobbili", "Cheepurupalli", "Gajapathinagaram", "Nellimarla", "Rajam (SC)", "Srungavarapukota", "Vizianagaram"],
      "West Godavari": ["Achanta", "Bhimavaram", "Narasapuram", "Palakollu", "Tadepalligudem", "Tanuku", "Undi"],
      "YSR Kadapa": ["Badvel (SC)", "Jammalamadugu", "Kadapa", "Kamalapuram", "Mydukur", "Proddatur", "Pulivendla"]
    },
    corporations: {
      "Anantapur": { "Anantapur Municipal Corporation": ["Anantapur Urban"] },
      "Chittoor": { "Chittoor Municipal Corporation": ["Chittoor"] },
      "East Godavari": { "Rajamahendravaram Municipal Corporation": ["Rajahmundry City", "Rajahmundry Rural"] },
      "Eluru": { "Eluru Municipal Corporation": ["Eluru"] },
      "Guntur": {
        "Guntur Municipal Corporation": ["Guntur East", "Guntur West"],
        "Mangalagiri-Tadepalli Municipal Corporation": ["Mangalagiri"]
      },
      "Kakinada": { "Kakinada Municipal Corporation": ["Kakinada City", "Kakinada Rural"] },
      "Krishna": { "Machilipatnam Municipal Corporation": ["Machilipatnam"] },
      "Kurnool": { "Kurnool Municipal Corporation": ["Kurnool"] },
      "NTR": { "Vijayawada Municipal Corporation (VMC)": ["Vijayawada Central", "Vijayawada East", "Vijayawada West"] },
      "Prakasam": { "Ongole Municipal Corporation": ["Ongole"] },
      "Sri Potti Sriramulu Nellore": { "Nellore Municipal Corporation": ["Nellore City", "Nellore Rural"] },
      "Srikakulam": { "Srikakulam Municipal Corporation": ["Srikakulam"] },
      "Tirupati": { "Tirupati Municipal Corporation": ["Tirupati"] },
      "Visakhapatnam": { "GVMC (Greater Visakhapatnam Municipal Corporation)": ["Bhimili", "Gajuwaka", "Visakhapatnam East", "Visakhapatnam North", "Visakhapatnam South", "Visakhapatnam West"] },
      "Vizianagaram": { "Vizianagaram Municipal Corporation": ["Vizianagaram"] },
      "YSR Kadapa": { "Kadapa Municipal Corporation": ["Kadapa"] }
    },
    municipalities: {
      "Anakapalli": { "Anakapalle Municipality": ["Anakapalle"], "Narsipatnam Municipality": ["Narsipatnam"], "Elamanchili Municipality": ["Elamanchili"] },
      "Anantapur": { "Guntakal Municipality": ["Guntakal"], "Tadpatri Municipality": ["Tadpatri"], "Rayadurg Municipality": ["Rayadurg"] },
      "Annamayya": { "Madanapalle Municipality": ["Madanapalle"], "Rayachoti Municipality": ["Rayachoti"] },
      "Bapatla": { "Bapatla Municipality": ["Bapatla"], "Chirala Municipality": ["Chirala"], "Repalle Municipality": ["Repalle"] },
      "Dr. B.R. Ambedkar Konaseema": { "Amalapuram Municipality": ["Amalapuram (SC)"], "Mandapeta Municipality": ["Mandapeta"], "Ramachandrapuram Municipality": ["Ramachandrapuram"] },
      "Guntur": { "Ponnur Municipality": ["Ponnur"], "Tenali Municipality": ["Tenali"] },
      "Kakinada": { "Peddapuram Municipality": ["Peddapuram"], "Pithapuram Municipality": ["Pithapuram"], "Samalkota Municipality": ["Peddapuram"], "Tuni Municipality": ["Tuni"] },
      "Krishna": { "Gudivada Municipality": ["Gudivada"], "Pedana Municipality": ["Pedana"] },
      "Kurnool": { "Adoni Municipality": ["Adoni"], "Yemmiganur Municipality": ["Yemmiganur"] },
      "Nandyal": { "Dhone Municipality": ["Dhone"], "Nandyal Municipality": ["Nandyal"] },
      "Palnadu": { "Chilakaluripet Municipality": ["Chilakaluripet"], "Narasaraopet Municipality": ["Narasaraopet"], "Piduguralla Municipality": ["Gurazala"], "Sattenapalli Municipality": ["Sattenapalli"], "Vinukonda Municipality": ["Vinukonda"] },
      "Prakasam": { "Markapur Municipality": ["Markapuram"], "Kandukur Municipality": ["Kandukur"] },
      "Sri Potti Sriramulu Nellore": { "Kavali Municipality": ["Kavali"] },
      "Sri Sathya Sai": { "Dharmavaram Municipality": ["Dharmavaram"], "Hindupur Municipality": ["Hindupur"], "Kadiri Municipality": ["Kadiri"] },
      "Tirupati": { "Gudur Municipality": ["Gudur (SC)"], "Srikalahasti Municipality": ["Srikalahasti"] },
      "Vizianagaram": { "Bobbili Municipality": ["Bobbili"] },
      "West Godavari": { "Bhimavaram Municipality": ["Bhimavaram"], "Narasapuram Municipality": ["Narasapuram"], "Palakollu Municipality": ["Palakollu"], "Tadepalligudem Municipality": ["Tadepalligudem"], "Tanuku Municipality": ["Tanuku"] },
      "YSR Kadapa": { "Proddatur Municipality": ["Proddatur"], "Pulivendula Municipality": ["Pulivendla"] }
    },
    assemblyMandals: {
      "Kakinada Rural": ["Kakinada Rural", "Karapa"],
      "Pithapuram": ["Gollaprolu", "Pithapuram", "U. Kothapalli"],
      "Peddapuram": ["Peddapuram", "Samalkota"],
      "Tuni": ["Kotananduru", "Thondangi", "Tuni"]
    }
  }
};