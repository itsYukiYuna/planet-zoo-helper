import {
    DLC, form, types, enclosures, enclosureTypes, exhibitTerrain, cohabitationOptions, conservation, 
    nativeRange, biomes, wildlifeReserves, ecosystems, speciesRoles, releaseGroups, 
    temperament, alphaDominance, socialGroup, offspringDispersal, matingSystem, matingSeason, reproductionDifficulty, 
    salinity, feeders, shelters, foodEnrichment, toyEnrichment, diseases, conservationTopics
} from "/pz2/scripts/filters.js";

    // // --- # 0 ---
    // name:{
    //     name: "name", 
    //     latin: "latin", 
    //     image: "/pz2/images/animals/name.webp", 
    //     imageURL: "link", 
    //     headshot: "/pz2/images/animal_headshots/name_headshot.png", 
    //     headshotURL: "link", 
    //     map: "link", 
    //     illustration: "link", 
    //     zoopedia: "link", 
    //     wiki: "link", 
   
    //     class: "class", 
    //     order: "order", 
    //     family: "family", 
    //     genus: "genus", 

    //     DLC: DLC., 
    //     form: form., 
    //     type: types., 
    //     enclosure: [enclosures.], 
    //     enclosureTypes: [enclosureTypes.], 
    //     exhibitTerrain: [exhibitTerrain.], 
    //     cohabitationOptions: cohabitationOptions., 
    //     conservation: conservation., 
  
    //     maxAnimalAppeal: 0, 
    //     careerAccreditation: 0, 
    //     franchiseAccreditation: 0, 

    //     nativeRange: [nativeRange.], 
    //     biomes: [biomes.], 
    //     nativeRangeMap: "text", 
    //     wildlifeReserves: [wildlifeReserves.], 
    //     researchGate: wildlifeReserves., 
    //     ecosystems: [ecosystems.], 
    //     speciesRoles: [speciesRoles.], 
    //     rolesRequired: [speciesRoles.], 
    //     releaseGroups: {
    //         name: {
    //             name: "name", 
    //             animals: 0, 
    //             males: 0, 
    //             females: 0, 
    //             vitality: 0, 
    //             longevity: 0, 
    //             fertility: 0, 
    //             immunity: 0, 
    //             geneticDiversity: 0, 
    //             shoalHealth: 0
    //         }
    //     }, 

    //     temperament: temperament., 
    //     dominance: "", 
    //     alphaDominance: alphaDominance., 
    //     socialGroup: socialGroup., 
    //     collectiveExhibit: {min: 0, max: 0}, 
    //     collectiveAquarium: {min: 0, max: 0}, 
    //     offspringDispersal: offspringDispersal., 
    //     matingSystem: matingSystem., 
    //     matingSeason: [matingSeason.], 
    //     reproductionDifficulty: reproductionDifficulty., 

    //     groupSizeMin: 0, 
    //     groupMixedMax: 0, 
    //     maxMalesMixed: 0, 
    //     maxMalesBachelor: 0, 
    //     maxFemalesMixed: 0, 
    //     maxFemalesBachelor: 0, 

    //     offspringPerMating: {min: 0, max: 0}, 
    //     preBirthMonths: 0, 
    //     interbirthMonths: 0, 
    //     juvenileYears: 0, 
    //     adultYears: 0, 
    //     elderlyYears: 0, 
    //     maturityAge: 0, 
    //     sterilityAge: 0, 

    //     barrierStrength: 0, 
    //     barrierHeight: 0, 
    //     landArea: 0, 
    //     landPerAddAdult: 0, 
    //     shelterArea: 0, 
    //     shelterPerAddAdult: 0, 
    //     climbableArea: 0, 
    //     climbablePerAddAdult: 0, 
    //     flyableArea: 0, 
    //     flyablePerAddAdult: 0, 
    //     waterArea: 0, 
    //     waterPerAddAdult: 0, 
    //     deepWaterArea: 0, 
    //     deepWaterPerAddAdult: 0, 
    //     diveDepth: 0, 

    //     temperatureRange: {min: 0, max: 0}, 
    //     humidityRange: {min: 0, max: 0}, 
    //     plantCoverage: {min: 0, max: 0}, 
    //     grassRange: {min: 0, max: 0}, 
    //     grassShort: {min: 0, max: 0}, 
    //     grassLong: {min: 0, max: 0}, 
    //     sandRange: {min: 0, max: 0}, 
    //     sandFine: {min: 0, max: 0}, 
    //     sandCoarse: {min: 0, max: 0}, 
    //     soilRange: {min: 0, max: 0}, 
    //     rockRange: {min: 0, max: 0}, 
    //     waterloggedRange: {min: 0, max: 0}, 
    //     snowRange: {min: 0, max: 0}, 

    //     foodGrade1: "name", 
    //     foodGrade1Cost: 0, 
    //     foodGrade1CostJuv: 0, 
    //     foodGrade2: "+ name", 
    //     foodGrade2Cost: 0, 
    //     foodGrade2CostJuv: 0, 

    //     salinity: [salinity.], 
    //     feeders: [feeders.], 
    //     shelters: [shelters.], 
    //     foodEnrichment: [foodEnrichment.], 
    //     toyEnrichment: [toyEnrichment.], 
    //     animalTalk: conservationTopics., 
    //     evolutionTopic: conservationTopics., 
    //     animalTypesTopic: conservationTopics., 
    //     activityPattern: conservationTopics., 
    //     animalDiet: conservationTopics., 
    //     conservationThreats: [conservationTopics.], 
    //     ambience: conservationTopics., 
    //     diseases: [diseases.], 

    //     cohabitation: , 
    //     releasable: , 
    //     guestsEnter: , 
    //     burrower: , 
    //     nestingSites: , 
    //     groupDivision: , 
    //     spawning: , 
    //     pregnancy: , 
    //     eggLaying: , 
    //     brooding: , 
    //     nestbound: , 
    //     canMoveOnLand: , 
    //     canJump: , 
    //     canClimb: , 
    //     canFly: , 
    //     canWade: , 
    //     canSwim: , 
    //     canDive: , 

    //     thrivingRequirements: {
    //         req1: {
    //             requirement: "text", 
    //             value: 0, 
    //             valueType: "text"
    //         }, 
    //         req2: {
    //             requirement: "text", 
    //             value: 0, 
    //             valueType: "text"
    //         }, 
    //         req3: {
    //             requirement: "Food Grade 2", 
    //         }, 
    //         req4: {
    //             requirement: "text", 
    //             value: 0, 
    //             valueType: "text"
    //         }, 
    //         req5: {
    //             requirement: "text", 
    //             value: 0, 
    //             valueType: "text"
    //         }
    //     }, 

    //     standardCoat: {
    //         standard: {
    //             name: "Standard", 
    //             description: "text"
    //         }
    //     }, 

    //     colourmorphs: {
    //         name: {
    //             name: "name", 
    //             description: "text", 
    //             icon: "image"
    //         }
    //     }, 

    //     thrivingRelationships: [""], 
    //     neutralRelationships: [""], 

    //     album: {
    //     name: "/pz2/images/albums/animal/image"
    //     }, 

    //     notes: ""
    // }, 

const animals = {
// --- BASEGAME ANIMALS ---

    // --- Zoopedia bundle#1 2026/06/23 ---

    // --- # 1 ---
    sumatranTiger:{
        name: "Sumatran Tiger", 
        latin: "Panthera tigris sumatrae", 
        image: "/pz2/images/animals/sumatranTiger.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYTc2YjFhZGEvVGlnZXJfU3VtYXRyYW4uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODI4NzMxNWEtODgwMS00ODIyLWEwYjgtZGQ3YjJlYjUzZjUxIn19", 
        headshot: "/pz2/images/animal_headshots/sumatranTiger_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sumatran-tiger", 
        wiki: "https://en.wikipedia.org/wiki/Sumatran_tiger", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Felidae", 
        genus: "Panthera", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.endangered, 

        maxAnimalAppeal: 8000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical, biomes.wetlands], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves:[wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.lowlandRainforest], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 30, 
                fertility: 20
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 20
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 3.4, 
        interbirthMonths: 21, 
        juvenileYears: 4, 
        adultYears: 5, 
        elderlyYears: 11, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 705, 
        landPerAddAdult: 110, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        climbableArea: 30, 
        climbablePerAddAdult: 10, 
        waterArea: 40, 
        waterPerAddAdult: 10, 
        diveDepth: 3, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 25, max: 100}, 
        grassRange: {min: 20, max: 90}, 
        sandRange: {min: 0, max: 60}, 
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 30}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 1200, 
        foodGrade1CostJuv: 600, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 1716, 
        foodGrade2CostJuv: 858, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.restraintFeeder, foodEnrichment.ribbedFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.preyScentedSack, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.scratchingPost, toyEnrichment.smallBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.jumpingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.traditionalMedicine, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.fip, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 6, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Scratching Post", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Deep Water Surface Area", 
                value: 50, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Orange coat with black stripes"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light orange coat with black stripes"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark orange coat with black stripes"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White coat with dark brown stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_headshot_Albino.png"
            }, 
            goldenMorph: {
                name: "Golden Morph", 
                description: "Golden Tiger: Pale orange coat with brown stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_headshot_Erythristic.png"
            }, 
            pseudomelanistic: {
                name: "Pseudomelanistic", 
                description: "Pseudomelanistic: Orange coat with thick black stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: {
            name: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a76b1ada/Tiger_Sumatran_illustration.jpg"
        }, 

        notes: "The first animal to be revealed in the PZ2 trailer on 2026/05/28 and the poster animal of the game, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 2 ---
    africanSavannahElephant:{
        name: "African Savannah Elephant", 
        latin: "Loxodonta africana", 
        image: "/pz2/images/animals/africanSavannahElephant.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYzdlZmU3ZmEvRWxlcGhhbnRfQWZyaWNhblNhdmFubmFoLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjgyODczMTVhLTg4MDEtNDgyMi1hMGI4LWRkN2IyZWI1M2Y1MSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/africanSavannahElephant_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c7efe7fa/Elephant_AfricanSavannah_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c7efe7fa/Elephant_AfricanSavannah_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c7efe7fa/Elephant_AfricanSavannah_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/african-savannah-elephant", 
        wiki: "https://en.wikipedia.org/wiki/African_bush_elephant", 
   
        class: "Mammalia", 
        order: "Proboscidea", 
        family: "Elephantidae", 
        genus: "Loxodonta", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 9000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland, biomes.wetlands], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.wetland, ecosystems.savannah, ecosystems.riverine], 
        speciesRoles: [speciesRoles.highBrowsers, speciesRoles.terrestrialForagers, speciesRoles.terrestrialSeedDispersers], 
        rolesRequired: null, 
        releaseGroups: {
            maleGroup: {
                name: "Bull Group", 
                males: 2, 
                longevity: 30, 
                fertility: 25, 
                immunity: 40, 
                geneticDiversity: 35
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 2, 
                longevity: 40, 
                fertility: 30, 
                immunity: 25
            }, 
            solitaryMale: {
                name: "Solitary Bull", 
                males: 1, 
                longevity: 40, 
                fertility: 25, 
                immunity: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Stable dominant female in female herd. Male dominance in bachelor pods changes depending on age/aggression.", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 2, 
        groupMixedMax: 16, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 5, 
        maxFemalesMixed: 15, 
        maxFemalesBachelor: 16, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 22, 
        interbirthMonths: 108, 
        juvenileYears: 10, 
        adultYears: 50, 
        elderlyYears: 26, 
        maturityAge: 10, 
        sterilityAge: 60, 

        barrierStrength: 4, 
        barrierHeight: 3, 
        landArea: 502, 
        landPerAddAdult: 502, 
        shelterArea: 56, 
        shelterPerAddAdult: 56, 
        waterArea: 25, 
        waterPerAddAdult: 25, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 20, max: 40}, 
        sandRange: {min: 10, max: 40}, 
        soilRange: {min: 20, max: 40}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 10, max: 40}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leaves and Branches", 
        foodGrade1Cost: 1322, 
        foodGrade1CostJuv: 661, 
        foodGrade2: "+ Hay", 
        foodGrade2Cost: 1884, 
        foodGrade2CostJuv: 942, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.fixedRollerFeederLarge, foodEnrichment.melonFeeder, foodEnrichment.suspendedHighGrazerFeeder, foodEnrichment.treeScatterFeeder, foodEnrichment.veggieJellyCake], 
        toyEnrichment: [toyEnrichment.gyro, toyEnrichment.largeBall, toyEnrichment.largeTyre, toyEnrichment.mudBath, toyEnrichment.musicalKeyboard, toyEnrichment.rubbingPillar, toyEnrichment.skittle], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.tallAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.eehv, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Mud Bath", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Spreading Crown", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Water Surface Area", 
                value: 500, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Waterfall and Metal Frame", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey Skin"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark grey skin"
            }, 
            standardBrown: {
                name: "Standard", 
                description: "Brown-grey skin"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Pink skin with dark patches", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c7efe7fa/Elephant_AfricanSavannah_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Masai Giraffe", "Reticulated Giraffe"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on Instagram the same day, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 3 ---
    secretarybird:{
        name: "Secretarybird", 
        latin: "Sagittarius serpentarius", 
        image: "/pz2/images/animals/secretarybird.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMDdiNTNhNDMvU2VjcmV0YXJ5YmlyZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4Mjg3MzE1YS04ODAxLTQ4MjItYTBiOC1kZDdiMmViNTNmNTEifX0=", 
        headshot: "/pz2/images/animal_headshots/secretarybird_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/07b53a43/Secretarybird_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/07b53a43/Secretarybird_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/07b53a43/Secretarybird_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/secretarybird", 
        wiki: "https://en.wikipedia.org/wiki/Secretarybird", 
   
        class: "Aves", 
        order: "Accipitriformes", 
        family: "Sagittariidae", 
        genus: "Sagittarius", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 4500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.grassland], 
        speciesRoles: [speciesRoles.predators, speciesRoles.scavengers], 
        rolesRequired: null, 
        releaseGroups: {
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 20, 
                immunity: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 1.6, 
        interbirthMonths: 12, 
        juvenileYears: 3, 
        adultYears: 11, 
        elderlyYears: 6, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 200, 
        landPerAddAdult: 100, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 60, 
        flyablePerAddAdult: 25, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 10, max: 40}, 
        grassRange: null, 
        grassShort: {min: 20, max: 80}, 
        sandRange: {min: 10, max: 70}, 
        soilRange: {min: 10, max: 70}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 625, 
        foodGrade1CostJuv: 312.5, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 882, 
        foodGrade2CostJuv: 441, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.canopyPlatformNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.dogBall, foodEnrichment.termiteMound], 
        toyEnrichment: [toyEnrichment.mirrorMobile, toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.plantPot, toyEnrichment.rubberSnake, toyEnrichment.treasureBox], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.wildlifePoisoning, conservationTopics.landSharingvsLandSparing], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Light Soil", 
                value: 30, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Climbable", 
                value: 12, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Canopy Platform Nest - Large", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey body, black flight feathers and orange face"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light grey body, black flight feathers and orange face"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Grey body with darker back, black flight feathers and orange face"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on the official website news the same day, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 4 ---
    africanPenguin:{
        name: "African Penguin", 
        latin: "Spheniscus demersus", 
        image: "/pz2/images/animals/africanPenguin.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMWI2ZmU3NjcvUGVuZ3Vpbl9BZnJpY2FuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjgyODczMTVhLTg4MDEtNDgyMi1hMGI4LWRkN2IyZWI1M2Y1MSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/africanPenguin_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/african-penguin", 
        wiki: "https://en.wikipedia.org/wiki/African_penguin", 
   
        class: "Aves", 
        order: "Sphenisciformes", 
        family: "Spheniscidae", 
        genus: "Spheniscus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.openSea], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 3, 
                females: 3, 
                longevity: 20, 
                fertility: 15, 
                geneticDiversity: 25
            }, 
            breedingPartners: {
                name: "Bonded Pair", 
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.colony, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 6, 
        groupMixedMax: 500, 
        maxMalesMixed: 500, 
        maxMalesBachelor: 500, 
        maxFemalesMixed: 500, 
        maxFemalesBachelor: 500, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.3, 
        interbirthMonths: 12, 
        juvenileYears: 5, 
        adultYears: 9, 
        elderlyYears: 16, 
        maturityAge: 5, 
        sterilityAge: 14, 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 180, 
        landPerAddAdult: 3, 
        shelterArea: 2, 
        shelterPerAddAdult: 2, 
        waterArea: 135, 
        waterPerAddAdult: 2, 
        deepWaterArea: 67, 
        deepWaterPerAddAdult: 2, 
        diveDepth: 2, 

        temperatureRange: {min: 3, max: 36}, 
        plantCoverage: {min: 0, max: 20}, 
        grassRange: null, 
        sandRange: {min: 20, max: 100}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 10, max: 100}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Small Whole Fish", 
        foodGrade1Cost: 83.75, 
        foodGrade1CostJuv: 41.88, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 113.25, 
        foodGrade2CostJuv: 56.63, 

        feeders: [feeders.foodTray, feeders.aquaticFeederFish, feeders.groundWaterFountain], 
        shelters: [shelters.animalBurrow, shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish], 
        toyEnrichment: [toyEnrichment.curioBall, toyEnrichment.platformFloats, toyEnrichment.sprinkler, toyEnrichment.submarineBuoy, toyEnrichment.tennisBall, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.waterHoop], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.climateChange, conservationTopics.foodScarcity, conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: true, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Water Hoop", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Aquatic Feeder - Fish", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Grass", 
                value: 40, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Coarse Sand", 
                value: 40, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black feathers with white front and black spots"
            }
        }, 

        colourmorphs: {
            brownMorph: {
                name: "Brown Morph", 
                description: "Brown mutation: Pale brown feathers with white front and brown spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_headshot_Albino.png"
            }, 
            partLeucistic: {
                name: "Part Leucistic", 
                description: "Part-Leucistic: White feathers with partial black mottled markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_headshot_Erythristic.png"
            }, 
            albino: {
                name: "Albino", 
                description: "Albino: White feathers", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1b6fe767/Penguin_African_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 5 ---
    europeanBison:{
        name: "European Bison", 
        latin: "Bison bonasus", 
        image: "/pz2/images/animals/europeanBison.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZWEwZWZmZGYvQmlzb25fRXVyb3BlYW4uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODI4NzMxNWEtODgwMS00ODIyLWEwYjgtZGQ3YjJlYjUzZjUxIn19", 
        headshot: "/pz2/images/animal_headshots/europeanBison_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ea0effdf/Bison_European_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ea0effdf/Bison_European_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ea0effdf/Bison_European_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/european-bison", 
        wiki: "https://en.wikipedia.org/wiki/European_bison", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Bison", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.nearThreatened, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe], 
        biomes: [biomes.temperate, biomes.taiga], 
        nativeRangeMap: "Europe", 
        wildlifeReserves:[wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.polandReserve, 
        ecosystems: [ecosystems.closedCanopyForest, ecosystems.pastures, ecosystems.openCanopyForest], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.largePrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 4, 
                longevity: 15, 
                geneticDiversity: 40
            }, 
            maleGroup: {
                name: "Bull Group", 
                males: 2, 
                longevity: 15, 
                geneticDiversity: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Matriarchal herds and dominant bulls", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 2, 
        groupMixedMax: 13, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 8, 
        maxFemalesMixed: 12, 
        maxFemalesBachelor: 13, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.7, 
        interbirthMonths: 15, 
        juvenileYears: 3, 
        adultYears: 17, 
        elderlyYears: 8, 
        maturityAge: 3, 
        sterilityAge: 20, 

        barrierStrength: 3, 
        barrierHeight: 1.25, 
        landArea: 420, 
        landPerAddAdult: 105, 
        shelterArea: 15, 
        shelterPerAddAdult: 15, 

        temperatureRange: {min: -15, max: 28}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: {min: 30, max: 100}, 
        sandRange: {min: 0, max: 40}, 
        soilRange: {min: 20, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 20}, 
        snowRange: {min: 0, max: 100}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 304, 
        foodGrade1CostJuv: 152, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 418, 
        foodGrade2CostJuv: 209, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.skittle], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.geneticBottlenecks, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.speciesReintroduction], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Bushes", 
                value: 8, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Mud Bath", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown fur and shaggy mane"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light brown fur and shaggy mane"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown fur and shaggy mane"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White fur and shaggy mane", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ea0effdf/Bison_European_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Red Deer", ""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#1 from 2026/06/23."
    }, 

    // --- Zoopedia bundle#2 2026/06/30 ---

    // --- # 6 ---
    westernChimpanzee:{
        name: "Western Chimpanzee", 
        latin: "Pan troglodytes verus", 
        image: "/pz2/images/animals/westernChimpanzee.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOGUzNzA5MWUvQ2hpbXBhbnplZV9XZXN0ZXJuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImZmNjFiZmI3LTkwZWEtNGQwYy1iMmZhLThiNjEwNGNjOGU1MCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/westernChimpanzee_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8e37091e/Chimpanzee_Western_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8e37091e/Chimpanzee_Western_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8e37091e/Chimpanzee_Western_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/western-chimpanzee", 
        wiki: "https://en.wikipedia.org/wiki/Western_chimpanzee", 
   
        class: "Mammalia", 
        order: "Primates", 
        family: "Hominidae", 
        genus: "Pan", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 8500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 2, 
                longevity: 40, 
                fertility: 30, 
                immunity: 25, 
                geneticDiversity: 35
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 40, 
                fertility: 25, 
                immunity: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Patriarchal dominance based on age and relations", 
        socialGroup: socialGroup.troop, 
        offspringDispersal: offspringDispersal.femaleOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 5, 
        groupMixedMax: 15, 
        maxMalesMixed: 10, 
        maxMalesBachelor: 10, 
        maxFemalesMixed: 10, 
        maxFemalesBachelor: 15, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8, 
        interbirthMonths: 52, 
        juvenileYears: 14, 
        adultYears: 36, 
        elderlyYears: 10, 
        maturityAge: 14, 
        sterilityAge: 50, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 780, 
        landPerAddAdult: 50, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        climbableArea: 80, 
        climbablePerAddAdult: 30, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: null, 
        grassShort: {min: 20, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 1221, 
        foodGrade1CostJuv: 610.5, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 1733, 
        foodGrade2CostJuv: 866.5, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.blockofFrozenFruit, foodEnrichment.fixedRollerFeederSmall, foodEnrichment.forageBox, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.naturalTermiteMound, foodEnrichment.suspendedForager, foodEnrichment.termiteMound, foodEnrichment.toolPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.blockofIce, toyEnrichment.bobbin, toyEnrichment.bobbinDrum, toyEnrichment.curioBall, toyEnrichment.grabBall, toyEnrichment.mirrorMobile, toyEnrichment.musicalKeyboard, toyEnrichment.smallBall, toyEnrichment.stuffedPandaLarge], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.strongAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Tool Puzzle Feeder", 
                value: 1, 
                valueType: "Object"
            }, 
            req2: {
                requirement: "Trees", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Climbable", 
                value: 20, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black hairs and brown-pink skin"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Black hairs and pink skin"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black hairs and brown skin"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White hairs and pink skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8e37091e/Chimpanzee_Western_headshot_Albino.png"
            }, 
            darkerVariation: {
                name: "Darker Variation", 
                description: "Black hairs and dark brown skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8e37091e/Chimpanzee_Western_headshot_Melanistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Western Lowland Gorilla"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on the official website news and Instagram the same day, was part of Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 7 ---
    saltwaterCrocodile:{
        name: "Saltwater Crocodile", 
        latin: "Crocodylus porosus", 
        image: "/pz2/images/animals/saltwaterCrocodile.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNGQ1M2Y3YmQvQ3JvY29kaWxlX1NhbHR3YXRlci5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/saltwaterCrocodile_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4d53f7bd/Crocodile_Saltwater_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4d53f7bd/Crocodile_Saltwater_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4d53f7bd/Crocodile_Saltwater_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/saltwater-crocodile", 
        wiki: "https://en.wikipedia.org/wiki/Saltwater_crocodile", 
   
        class: "Reptilia", 
        order: "Crocodilia", 
        family: "Crocodylidae", 
        genus: "Crocodylus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.asia, nativeRange.oceania], 
        biomes: [biomes.tropical, biomes.mangrove, biomes.estuarine], 
        nativeRangeMap: "Asia, Oceania", 
        wildlifeReserves:[wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.forestSwamp, ecosystems.river], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Males are territorial", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 7, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 6, 
        maxFemalesBachelor: 7, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 3, 
        interbirthMonths: 11, 
        juvenileYears: 14, 
        adultYears: 50, 
        elderlyYears: 50, 
        maturityAge: 14, 
        sterilityAge: "Death", 

        barrierStrength: 3, 
        barrierHeight: 1, 
        landArea: 155, 
        landPerAddAdult: 15, 
        waterArea: 75, 
        waterPerAddAdult: 25, 
        deepWaterArea: 30, 
        deepWaterPerAddAdult: 7.5, 
        diveDepth: 3, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 0, max: 60}, 
        grassRange: null, 
        grassShort: {min: 0, max: 50}, 
        sandRange: {min: 30, max: 100}, 
        soilRange: {min: 20, max: 70}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 391, 
        foodGrade1CostJuv: 195.5, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 545, 
        foodGrade2CostJuv: 272.5, 

        feeders: [feeders.foodTray, feeders.aquaticFeederFish, feeders.groundWaterFountain], 
        shelters: [shelters.moundNestLarge, shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.frozenBloodPumpkin, foodEnrichment.restraintFeeder], 
        toyEnrichment: [toyEnrichment.mudBath, toyEnrichment.platformFloats, toyEnrichment.rubberDuck, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.smallBall, toyEnrichment.smallBubbleMachine], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.strongAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.nematodiasis, diseases.nileCrocodilePoxvirus, diseases.salmonellosis, diseases.streptococcosis, diseases.ulcerativeDermatitis, diseases.ulcerativeStomatitis, diseases.westNileVirus], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Shelter Space", 
                value: 40, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Semi-Aquatic", 
                value: 8, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Platform Floats", 
                value: 1, 
                valueType: "Object"
            }, 
            req5: {
                requirement: "Aquatic Feeder - Fish", 
                value: 1, 
                valueType: "Object"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey scaled skin with dark markings"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Yellow-grey scaled skin with dark markings"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Green-grey scaled skin with dark markings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Off-white scaled skin with dark green markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4d53f7bd/Crocodile_Saltwater_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on Instagram on 2026/06/02, was part of Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 8 ---
    commonHippopotamus:{
        name: "Common Hippopotamus", 
        latin: "Hippopotamus amphibius", 
        image: "/pz2/images/animals/commonHippopotamus.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNWNhOTg2YzAvSGlwcG9wb3RhbXVzX0NvbW1vbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/commonHippopotamus_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5ca986c0/Hippopotamus_Common_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5ca986c0/Hippopotamus_Common_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5ca986c0/Hippopotamus_Common_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/common-hippopotamus", 
        wiki: "https://en.wikipedia.org/wiki/Hippopotamus", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Hippopotamidae", 
        genus: "Hippopotamus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 5500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.wetlands, biomes.lakesRivers], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.swamp], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.wetlandEngineers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Pod", 
                males: 1, 
                females: 6, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 30
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Males are dominant", 
        socialGroup: socialGroup.pod, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 3, 
        groupMixedMax: 30, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 3, 
        maxFemalesMixed: 29, 
        maxFemalesBachelor: 30, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8, 
        interbirthMonths: 16, 
        juvenileYears: 7, 
        adultYears: 33, 
        elderlyYears: 15, 
        maturityAge: 7, 
        sterilityAge: 40, 

        barrierStrength: 4, 
        barrierHeight: 2, 
        landArea: 502, 
        landPerAddAdult: 251, 
        shelterArea: 35, 
        shelterPerAddAdult: 35, 
        waterArea: 502, 
        waterPerAddAdult: 251, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 20, max: 60}, 
        grassLong: {min: 15, max: 60}, 
        sandRange: {min: 20, max: 60}, 
        soilRange: {min: 0, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 20, max: 60}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Young Branches and Leaves", 
        foodGrade1Cost: 728, 
        foodGrade1CostJuv: 364, 
        foodGrade2: "+ Hay", 
        foodGrade2Cost: 1018, 
        foodGrade2CostJuv: 509, 

        feeders: [feeders.foodTrough, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.melonFeeder], 
        toyEnrichment: [toyEnrichment.gyro, toyEnrichment.largeTyre, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.skittle, toyEnrichment.sprinkler, toyEnrichment.waterfallAndMetalFrame, toyEnrichment.bubbleBlowerAirstone], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.vocalAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Waterfall And Metal Frame", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Aquatic", 
                value: 30, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Rubbing Pillar", 
                value: 3, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Barrel Feeder - Hanging", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-brown skin with pink mottling"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Pink skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5ca986c0/Hippopotamus_Common_headshot_Albino.png"
            }, 
            leucisticMottling: {
                name: "Leucistic", 
                description: "Leucistic: Pink skin with black mottling", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5ca986c0/Hippopotamus_Common_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased during the PZ2 trailer on 2026/05/28 with the pre-order bonus and confirmed in PC Gamer Magazine on 2026/06/18, was part of Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 9 ---
    goodfellowsTreeKangaroo:{
        name: "Goodfellow's Tree-Kangaroo", 
        latin: "Dendrolagus goodfellowi", 
        image: "/pz2/images/animals/goodfellowsTreeKangaroo.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOTVhNjg3Y2QvS2FuZ2Fyb29fR29vZGZlbGxvd3NUcmVlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/goodfellowsTreeKangaroo_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/95a687cd/Kangaroo_GoodfellowsTree_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/95a687cd/Kangaroo_GoodfellowsTree_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/95a687cd/Kangaroo_GoodfellowsTree_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/goodfellow-s-tree-kangaroo", 
        wiki: "https://en.wikipedia.org/wiki/Goodfellow%27s_tree-kangaroo", 
   
        class: "Mammalia", 
        order: "Diprotodontia", 
        family: "Macropodidae", 
        genus: "Dendrolagus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 4000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.oceania], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 20, 
                immunity: 30
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 9.8, 
        interbirthMonths: 14, 
        juvenileYears: 3, 
        adultYears: 6, 
        elderlyYears: 11, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1, 
        landArea: 200, 
        landPerAddAdult: 50, 
        shelterArea: 7.5, 
        shelterPerAddAdult: 7.5, 
        climbableArea: 20, 
        climbablePerAddAdult: 10, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 40, max: 100}, 
        grassRange: {min: 0, max: 30}, 
        sandRange: {min: 0, max: 50}, 
        soilRange: {min: 50, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 541, 
        foodGrade1CostJuv: 270.5, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 760, 
        foodGrade2CostJuv: 380, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedForager, foodEnrichment.suspendedPerchFeeder, foodEnrichment.suspendedPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.rattle, toyEnrichment.suspendedPerch, toyEnrichment.tennisBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.traditionalMedicine, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Heavy Soil", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Suspended Puzzle Feeder", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Rufous back with maroon markings, cream front and limbs"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased during the PZ2 trailer on 2026/05/28 on a zookeeper's tablet and confirmed via Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 10 ---
    redPanda:{
        name: "Red Panda", 
        latin: "Ailurus fulgens", 
        image: "/pz2/images/animals/redPanda.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNDc4Njc2YzEvUGFuZGFfUmVkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/redPanda_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/478676c1/Panda_Red_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/478676c1/Panda_Red_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/478676c1/Panda_Red_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/red-panda", 
        wiki: "https://en.wikipedia.org/wiki/Red_panda", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Ailuridae", 
        genus: "Ailurus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 5500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga], 
        nativeRangeMap: "Asia", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 30, 
                fertility: 20
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 4.3, 
        interbirthMonths: 8, 
        juvenileYears: 1, 
        adultYears: 5, 
        elderlyYears: 8, 
        maturityAge: 1.5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 3, 
        landArea: 160, 
        landPerAddAdult: 80, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        climbableArea: 60, 
        climbablePerAddAdult: 20, 

        temperatureRange: {min: -6, max: 28}, 
        plantCoverage: {min: 35, max: 100}, 
        grassRange: {min: 50, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 5}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Bamboo", 
        foodGrade1Cost: 756, 
        foodGrade1CostJuv: 378, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 1066, 
        foodGrade2CostJuv: 533, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.dogBall, foodEnrichment.forageBox, foodEnrichment.foragingWall, foodEnrichment.melonFeeder, foodEnrichment.treeForager], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.mirrorMobile, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.tennisBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.bambooDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.foodScarcity, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 10, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Rocks", 
                value: 10, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red-orange fur with black legs and striped tail"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Bright red fur with black legs and striped tail"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark red fur with black legs and striped tail"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Pale red fur with black legs and faintly striped tail", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/478676c1/Panda_Red_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: [""], 

        album: null, 

        notes: "Teased on 2026/06/26 with 'Guess the Animal' and confirmed via Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 11 ---
    humpheadWrasse:{
        name: "Humphead Wrasse", 
        latin: "Cheilinus undulatus", 
        image: "/pz2/images/animals/humpheadWrasse.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOTlhNTZmYzcvV3Jhc3NlX0h1bXBoZWFkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/humpheadWrasse_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/99a56fc7/Wrasse_Humphead_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/99a56fc7/Wrasse_Humphead_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/99a56fc7/Wrasse_Humphead_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/humphead-wrasse", 
        wiki: "https://en.wikipedia.org/wiki/Humphead_wrasse", 
   
        class: "Actinopterygii", 
        order: "Labriformes", 
        family: "Labridae", 
        genus: "Cheilinus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                immunity: 30
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 30
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 30, 
                immunity: 20, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Dominant large adult males", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 10, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 9, 
        maxFemalesBachelor: 10, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 0, 
        interbirthMonths: 24, 
        juvenileYears: 6, 
        adultYears: 22, 
        elderlyYears: 22, 
        maturityAge: 6, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 60, 
        deepWaterPerAddAdult: 12.5, 
        diveDepth: 2, 

        temperatureRange: {min: 22, max: 30}, 
        plantCoverage: {min: 0, max: 80}, 
        grassRange: null, 
        sandRange: {min: 30, max: 80}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 20, max: 70}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Small Whole Fish", 
        foodGrade1Cost: 343, 
        foodGrade1CostJuv: 171.5, 
        foodGrade2: "+ Clams and Crustaceans", 
        foodGrade2Cost: 482, 
        foodGrade2CostJuv: 241, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.overexploitation], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Coral", 
                value: 12, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Fine Sand", 
                value: 35, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Large Indo-Pacific Reef animals", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standardMale: {
                name: "Standard", 
                description: "Male: Green-yellow marbled body with blue-yellow head"
            }, 
            standardFemale: {
                name: "Standard", 
                description: "Female: Red marbled body with yellow fins and orange-blue head"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 
        neutralRelationships: ["Ocean Sunfish", "Red Lionfish"], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed via Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 12 ---
    brownTrout:{
        name: "Brown Trout", 
        latin: "Salmo trutta", 
        image: "/pz2/images/animals/brownTrout.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMGUxOTQxZGIvVHJvdXRfQnJvd24uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODgzYWY0YmQtOGM0Yy00MTQzLTg4ZjAtMWI4ODQyZDg4NjAxIn19", 
        headshot: "/pz2/images/animal_headshots/brownTrout_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0e1941db/Trout_Brown_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0e1941db/Trout_Brown_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0e1941db/Trout_Brown_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/brown-trout", 
        wiki: "https://en.wikipedia.org/wiki/Brown_trout", 
   
        class: "Actinopterygii", 
        order: "Salmoniformes", 
        family: "Salmonidae", 
        genus: "Salmo", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Europe, Western Asia, North Africa (Atlas Mountains)", 
        wildlifeReserves:[wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.swedenReserve, 
        ecosystems: [ecosystems.lakeTemperate, ecosystems.lakeTaiga, ecosystems.lakeLoch], 
        speciesRoles: [speciesRoles.underwaterPredators], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 35
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Larger males are more dominant", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 6}, 
        collectiveAquarium: {min: 10, max: 20}, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 1.9, 
        interbirthMonths: 10, 
        juvenileYears: 3, 
        adultYears: 9, 
        elderlyYears: 15, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 12, max: 19}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 125, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 172, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.invasiveSpecies, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Olive-silvery body with brown spots and pale underside"
            }
        }, 

        colourmorphs: {
            oliveMorph: {
                name: "Olive Morph", 
                description: "Olive-yellow body with brown spots and pale underside", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0e1941db/Trout_Brown_headshot_Erythristic.png"
            }, 
            copperMorph: {
                name: "Copper Morph", 
                description: "Copper-brown body with brown spots and pale underside", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0e1941db/Trout_Brown_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 13 ---
    europeanPeacock:{
        name: "European Peacock", 
        latin: "Aglais io", 
        image: "/pz2/images/animals/europeanPeacock.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZTU3YzYxMmUvQnV0dGVyZmx5X0V1cm9wZWFuUGVhY29jay5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/europeanPeacock_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e57c612e/Butterfly_EuropeanPeacock_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e57c612e/Butterfly_EuropeanPeacock_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/european-peacock", 
        wiki: "https://en.wikipedia.org/wiki/Aglais_io", 
   
        class: "Insecta", 
        order: "Lepidoptera", 
        family: "Nymphalidae", 
        genus: "Aglais", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.avian, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitWalkthrough], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.grassland, biomes.temperate], 
        nativeRangeMap: "Europe, Asia", 

        dominance: "Males are territorial", 
        socialGroup: socialGroup.swarm, 
        collectiveExhibit: {min: 1, max: 15}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 11, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 1, 
        maturityAge: 0.1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 18, max: 25}, 
        humidityRange: {min: 60, max: 80}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.nectarivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.beePopulationDecline], 
        ambience: conservationTopics.grasslandEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown-rimmed red wings with blue eye-spots and black markings, brown body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Cloudless Sulphur", "Menelaus Blue Morpho", "", "Old World Swallowtail", "Sri Lankan Rose"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#2 from 2026/06/30."
    }, 
    // --- # 14 ---
    danubeCrestedNewt:{
        name: "Danube Crested Newt", 
        latin: "Triturus dobrogicus", 
        image: "/pz2/images/animals/danubeCrestedNewt.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMzE0NjUyMjIvU2FsYW1hbmRlcl9EYW51YmVDcmVzdGVkTmV3dC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/danubeCrestedNewt_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/31465222/Salamander_DanubeCrestedNewt_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/31465222/Salamander_DanubeCrestedNewt_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/danube-crested-newt", 
        wiki: "https://en.wikipedia.org/wiki/Danube_crested_newt", 
   
        class: "Amphibia", 
        order: "Urodela", 
        family: "Salamandridae", 
        genus: "Triturus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.europe], 
        biomes: [biomes.wetlands, biomes.lakesRivers], 
        nativeRangeMap: "Europe", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 6, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 11, 
        juvenileYears: 3, 
        adultYears: 4, 
        elderlyYears: 10, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        temperatureRange: {min: 12, max: 25}, 
        humidityRange: {min: 55, max: 75}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.infectiousDisease, conservationTopics.amphibianExtinctionCrisis], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Olive body with black markings, orange underside and legs"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#2 from 2026/06/30."
    }, 

    // --- Zoopedia bundle#3 2026/07/07 ---

    // --- # 15 ---
    hawksbillTurtle:{
        name: "Hawksbill Turtle", 
        latin: "Eretmochelys imbricata", 
        image: "/pz2/images/animals/hawksbillTurtle.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYTNiNjBlNjkvVHVydGxlX0hhd2tzYmlsbC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/hawksbillTurtle_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a3b60e69/Turtle_Hawksbill_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a3b60e69/Turtle_Hawksbill_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a3b60e69/Turtle_Hawksbill_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/hawksbill-turtle", 
        wiki: "https://en.wikipedia.org/wiki/Hawksbill_sea_turtle", 
   
        class: "Reptilia", 
        order: "Testudines", 
        family: "Cheloniidae", 
        genus: "Eretmochelys", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 4000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa, nativeRange.europe, nativeRange.asia, nativeRange.northAmerica, nativeRange.southAmerica, nativeRange.atlanticOcean, nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.mangrove, biomes.estuarine, biomes.openSea, biomes.reef], 
        nativeRangeMap: "Worldwide tropical and temperate oceans", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }, 
            solitaryFemale: {
                females: 1, 
                fertility: 30, 
                immunity: 20
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 4, 
        maxFemalesMixed: 3, 
        maxFemalesBachelor: 4, 

        offspringPerMating: {min: 2, max: 4}, 
        preBirthMonths: 2, 
        interbirthMonths: 34, 
        juvenileYears: 25, 
        adultYears: 5, 
        elderlyYears: 20, 
        maturityAge: 25, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 100, 
        deepWaterPerAddAdult: 25, 
        diveDepth: 2, 

        temperatureRange: {min: 22, max: 30}, 
        plantCoverage: {min: 10, max: 70}, 
        grassRange: null, 
        sandRange: null, 
        sandFine: {min: 50, max: 100}, 
        sandCoarse: {min: 0, max: 5}, 
        soilRange: {min: 0, max: 5}, 
        rockRange: {min: 0, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 548, 
        foodGrade1CostJuv: 274, 
        foodGrade2: "+ Clams and Crustaceans", 
        foodGrade2Cost: 771, 
        foodGrade2CostJuv: 385.5, 

        salinity: [salinity.brackish, salinity.saltwater], 
        feeders: [feeders.aquaticFeederPlant, feeders.veggieMatFeeder], 
        shelters: [shelters.turtleNestLarge], 
        foodEnrichment: [foodEnrichment.veggieBundle], 
        toyEnrichment: [toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.latticeBall, toyEnrichment.squareFloat], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.climateChange, conservationTopics.bycatch, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.candidiasis, diseases.furunculosis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.vibriosis, diseases.viralErythrocyticNecrosis], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Indo-Pacific Reef Shoals Social Group", 
                value: 1, 
                valueType: "Species"
            }, 
            req2: {
                requirement: "Seagrass", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Coral", 
                value: 10, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow-grey skin with brown scutes, tortoiseshell carapace and yellow plastron"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White skin and carapace", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a3b60e69/Turtle_Hawksbill_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Golden Trevally", "", "Indo-Pacific Sergeant", "Longfin Batfish", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Schooling Bannerfish", "", "Yellow Tang"], 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Clown Triggerfish", "Dolphinfish", "", "Humphead Wrasse", "Indo-Pacific Leopard Shark", "", "Ocellated Eagle Ray", "Red Lionfish", "Sailfin Snapper", ""], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on the official website news and Instagram the same day - the poster aquarium species of the game, was part of Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 16 ---
    plainsZebra:{
        name: "Plains Zebra", 
        latin: "Equus quagga", 
        image: "/pz2/images/animals/plainsZebra.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNDhlYzA2MWIvWmVicmFfUGxhaW5zLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/plainsZebra_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/plains-zebra", 
        wiki: "https://en.wikipedia.org/wiki/Plains_zebra", 
   
        class: "Mammalia", 
        order: "Perissodactyla", 
        family: "Equidae", 
        genus: "Equus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.nearThreatened, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.grassland, ecosystems.wateringHole], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Harem Group", 
                males: 1, 
                females: 3
            }, 
            maleGroup: {
                name: "Stallion Group", 
                males: 3
            }
        }, 

        temperament: temperament.confident, 
        dominance: "1 dominant male per group, females ranked by age", 
        socialGroup: socialGroup.harem, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 3, 
        groupMixedMax: 6, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 6, 
        maxFemalesMixed: 5, 
        maxFemalesBachelor: 6, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 13, 
        interbirthMonths: 11, 
        juvenileYears: 4, 
        adultYears: 14, 
        elderlyYears: 22, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 460, 
        landPerAddAdult: 140, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 40, max: 80}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 174, 
        foodGrade1CostJuv: 87, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 237, 
        foodGrade2CostJuv: 118.5, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.curioBall, toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubberChicken, toyEnrichment.rubbingPillar], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Coarse Sand", 
                value: 30, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Grass", 
                value: 15, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black and white striped coat"
            }
        }, 

        colourmorphs: {
            erythristic: {
                name: "Erythristic", 
                description: "Erythristic: Red and white striped coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_headshot_Albino.png"
            }, 
            amelanistic: {
                name: "Amelanistic", 
                description: "Amelanistic: Pale and white striped coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_headshot_Erythristic.png"
            }, 
            partMelanistic: {
                name: "Part Melanistic", 
                description: "Part Melanistic: Black and white striped coat with large black blotches", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_headshot_Leucistic.png"
            }, 
            pseudomelanistic: {
                name: "Pseudomelanistic", 
                description: "Pseudomelanistic: Dark coat with white spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/48ec061b/Zebra_Plains_headshot_Melanistic.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on Instagram on 2026/06/02, was part of Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 17 ---
    blueWildebeest:{
        name: "Blue Wildebeest", 
        latin: "Connochaetes taurinus", 
        image: "/pz2/images/animals/blueWildebeest.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYzczMjgxMWMvV2lsZGViZWVzdF9CbHVlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/blueWildebeest_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/blue-wildebeest", 
        wiki: "https://en.wikipedia.org/wiki/Blue_wildebeest", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Connochaetes", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.grassland], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 4
            }, 
            femaleGroup: {
                females: 4
            }, 
            solitaryMale: {
                name: "Solitary Bull", 
                males: 1
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Territorial bulls, female hierarchy within herd", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 4, 
        groupMixedMax: 20, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 9, 
        maxFemalesMixed: 19, 
        maxFemalesBachelor: 20, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.5, 
        interbirthMonths: 4, 
        juvenileYears: 2, 
        adultYears: 13, 
        elderlyYears: 6, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 410, 
        landPerAddAdult: 40, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 30, max: 80}, 
        grassLong: {min: 25, max: 80}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 20, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 169, 
        foodGrade1CostJuv: 84.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 228, 
        foodGrade2CostJuv: 114, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederSmall, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder, foodEnrichment.veggieJellyCake], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.suspendedBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.infectiousDisease, conservationTopics.climateChange, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Bushes", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Grass", 
                value: 15, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-brown fur with dark stripes"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey fur with dark stripes"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Brown fur with dark stripes"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White fur with cream stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_headshot_Albino.png"
            }, 
            erythristic: {
                name: "Erythristic", 
                description: "Erythristic: Red fur with orange stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_headshot_Erythristic.png"
            }, 
            kingMorph: {
                name: "King Morph", 
                description: "King Wildebeest: White patch, mane and tail on brown fur", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c732811c/Wildebeest_Blue_headshot_Piebald.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 18 ---
    lion:{
        name: "Lion", 
        latin: "Panthera leo", 
        image: "/pz2/images/animals/lion.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZjQ2MThmMjAvTGlvbl9BZnJpY2FuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/lion_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/f4618f20/Lion_African_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/f4618f20/Lion_African_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/f4618f20/Lion_African_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/lion", 
        wiki: "https://en.wikipedia.org/wiki/Lion", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Felidae", 
        genus: "Panthera", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 8500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.savannah, ecosystems.rockyHills, ecosystems.riverine], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            mixedGroup: {
                name: "Pride", 
                males: 1, 
                females: 3, 
                longevity: 40, 
                fertility: 25, 
                immunity: 30, 
                geneticDiversity: 35
            }, 
            maleGroup: {
                name: "Male Coalition", 
                males: 2, 
                longevity: 40, 
                fertility: 30, 
                immunity: 25, 
                geneticDiversity: 35
            }, 
            femaleGroup: {
                females: 3, 
                longevity: 30, 
                fertility: 40, 
                immunity: 25
            }
        }, 

        temperament: temperament.confident, 
        dominance: "One dominant male, rarely male coalitions. Female hierarchy based on age.", 
        socialGroup: socialGroup.pride, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 2, 
        groupMixedMax: 30, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 5, 
        maxFemalesMixed: 29, 
        maxFemalesBachelor: 30, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 3.6, 
        interbirthMonths: 32, 
        juvenileYears: 3, 
        adultYears: 12, 
        elderlyYears: 5, 
        maturityAge: 3, 
        sterilityAge: 15, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 810, 
        landPerAddAdult: 110, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 20, max: 90}, 
        sandRange: {min: 0, max: 60}, 
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 1262, 
        foodGrade1CostJuv: 631, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 1802, 
        foodGrade2CostJuv: 901, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.restraintFeeder], 
        toyEnrichment: [toyEnrichment.preyScentedSack, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.scratchingPost, toyEnrichment.smallBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.strongAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.fip, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Restraint Feeder", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 10, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Trees", 
                value: 6, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Long Grass", 
                value: 50, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standardMale: {
                name: "Standard", 
                description: "Male: Yellow fur and mane"
            }, 
            standardMaleLight: {
                name: "Standard", 
                description: "Male: Pale sandy fur and red mane"
            }, 
            standardMaleDark: {
                name: "Standard", 
                description: "Male: Sandy fur and dark mane"
            }, 
            standardFemale: {
                name: "Standard", 
                description: "Female: Yellow fur"
            }, 
            standardFemaleLight: {
                name: "Standard", 
                description: "Female: Pale sandy fur"
            }, 
            standardFemaleDark: {
                name: "Standard", 
                description: "Female: Sandy fur"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White fur", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/f4618f20/Lion_African_headshot_Erythristic.png"
            }, 
            darkerVariation: {
                name: "Darker Variation", 
                description: "Dark beige fur and black mane", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/f4618f20/Lion_African_headshot_Melanistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Mentioned on the official website news on 2026/05/28, teased on 2026/07/03 with 'Guess the Animal', revealed in the feature focus video and article on 2026/07/07, was part of Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 19 ---
    redDeer:{
        name: "Red Deer", 
        latin: "Cervus elaphus", 
        image: "/pz2/images/animals/redDeer.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvN2VlMDY4MmEvRGVlcl9SZWQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODgzYWY0YmQtOGM0Yy00MTQzLTg4ZjAtMWI4ODQyZDg4NjAxIn19", 
        headshot: "/pz2/images/animal_headshots/redDeer_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7ee0682a/Deer_Red_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7ee0682a/Deer_Red_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7ee0682a/Deer_Red_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/red-deer", 
        wiki: "https://en.wikipedia.org/wiki/Red_deer", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Cervidae", 
        genus: "Cervus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa, nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate], 
        nativeRangeMap: "Europe, Asia, Africa", 
        wildlifeReserves:[wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.pastures, ecosystems.mixedLowlandForest], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey, speciesRoles.terrestrialPollinators, speciesRoles.lowBrowsers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 2
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 4
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Dominant solitary males compete for harems", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 9, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 10, 
        maxFemalesMixed: 8, 
        maxFemalesBachelor: 15, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.2, 
        interbirthMonths: 4, 
        juvenileYears: 4, 
        adultYears: 14, 
        elderlyYears: 9, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 360, 
        landPerAddAdult: 45, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: -5, max: 28}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: {min: 30, max: 100}, 
        grassLong: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 0, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 173, 
        foodGrade1CostJuv: 86.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 235, 
        foodGrade2CostJuv: 117.5, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederSmall, foodEnrichment.dogBall, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.vocalAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Bushes", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Grass", 
                value: 10, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Trees", 
                value: 3, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red-brown coat"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey-brown coat"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark-brown coat"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Cream coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7ee0682a/Deer_Red_headshot_Leucistic.png"
            }, 
            melanistic: {
                name: "Melanistic", 
                description: "Melanistic: Black coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7ee0682a/Deer_Red_headshot_Melanistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Cape Buffalo", "European Bison", "", "Przewalski's Horse", ""], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed on the official website news the next day, was part of Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 20 ---
    eurasianBrownBear:{
        name: "Eurasian Brown Bear", 
        latin: "Ursus arctos arctos", 
        image: "/pz2/images/animals/eurasianBrownBear.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMjYwM2YyNWYvQmVhcl9FdXJhc2lhbkJyb3duLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/eurasianBrownBear_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2603f25f/Bear_EurasianBrown_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2603f25f/Bear_EurasianBrown_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2603f25f/Bear_EurasianBrown_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/eurasian-brown-bear", 
        wiki: "https://en.wikipedia.org/wiki/Eurasian_brown_bear", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Ursidae", 
        genus: "Ursus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 4500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "Europe, Asia", 
        wildlifeReserves:[wildlifeReserves.swedenReserve], 
        researchGate: wildlifeReserves.swedenReserve, 
        ecosystems: [ecosystems.moorland, ecosystems.lakeTaiga, ecosystems.lakeLoch, ecosystems.moorland], 
        speciesRoles: [speciesRoles.predators, speciesRoles.terrestrialSeedDispersers, speciesRoles.highBrowsers, speciesRoles.terrestrialPollinators], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3, 
                fertility: 20, 
                immunity: 15, 
                geneticDiversity: 25
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 15, 
                fertility: 20
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                fertility: 15
            }
        }, 

        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 7.5, 
        interbirthMonths: 52, 
        juvenileYears: 4, 
        adultYears: 21, 
        elderlyYears: 1, 
        maturityAge: 4, 
        sterilityAge: 25, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 970, 
        landPerAddAdult: 145, 
        shelterArea: 30, 
        shelterPerAddAdult: 30, 
        waterArea: 30, 
        waterPerAddAdult: 5, 

        temperatureRange: {min: -15, max: 28}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: {min: 10, max: 50}, 
        sandRange: {min: 10, max: 50}, 
        soilRange: {min: 10, max: 50}, 
        rockRange: {min: 10, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 100}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 601, 
        foodGrade1CostJuv: 300.5, 
        foodGrade2: "+ Meat Cuts and Fruit", 
        foodGrade2Cost: 843, 
        foodGrade2CostJuv: 421.5, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.blockofFrozenFruit, foodEnrichment.fixedRollerFeederLarge, foodEnrichment.foragingWall, foodEnrichment.frozenBloodPumpkin, foodEnrichment.grazingBallFeeder, foodEnrichment.melonFeeder, foodEnrichment.treeScatterFeeder], 
        toyEnrichment: [toyEnrichment.blockofIce, toyEnrichment.bobbin, toyEnrichment.bobbinDrum, toyEnrichment.fireHoseBall, toyEnrichment.herbScentMarker, toyEnrichment.largeBall, toyEnrichment.preyScentedSack, toyEnrichment.rubbingPillar, toyEnrichment.suspendedBall, toyEnrichment.tyre, toyEnrichment.windChimes], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.speciesReintroduction], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 12, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 120, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Tree Litter", 
                value: 15, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Fruit Bearing", 
                value: 3, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red-brown fur"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey-brown fur"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown fur"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White fur", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2603f25f/Bear_EurasianBrown_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 21 ---
    commonBluetongue:{
        name: "Common Bluetongue", 
        latin: "Tiliqua scincoides", 
        image: "/pz2/images/animals/commonBluetongue.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvM2YzMTQwZjkvTGl6YXJkX0Vhc3Rlcm5CbHVlVG9uZ3VlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/commonBluetongue_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3f3140f9/Lizard_EasternBlueTongued_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3f3140f9/Lizard_EasternBlueTongued_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/common-bluetongue", 
        wiki: "https://en.wikipedia.org/wiki/Tiliqua_scincoides", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Scincidae", 
        genus: "Tiliqua", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.xericShallow, exhibitTerrain.xericDeep], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.oceania], 
        biomes: [biomes.grassland, biomes.tropical, biomes.temperate], 
        nativeRangeMap: "Oceania", 

        dominance: "No dominance structure", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 4, 
        interbirthMonths: 8, 
        juvenileYears: 2, 
        adultYears: 12, 
        elderlyYears: 20, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        temperatureRange: {min: 25, max: 35}, 
        humidityRange: {min: 50, max: 60}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.desertEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Tan body with dark brown banding and pale underside"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#3 from 2026/07/07."
    }, 
    // --- # 22 ---
    goldenPoisonFrog:{
        name: "Golden Poison Frog", 
        latin: "Phyllobates terribilis", 
        image: "/pz2/images/animals/goldenPoisonFrog.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOWNlNzY2MGUvVHJlZUZyb2dfR29sZGVuUG9pc29uLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/goldenPoisonFrog_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce7660e/TreeFrog_GoldenPoison_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce7660e/TreeFrog_GoldenPoison_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/golden-poison-frog", 
        wiki: "https://en.wikipedia.org/wiki/Golden_poison_frog", 
   
        class: "Amphibia", 
        order: "Anura", 
        family: "Dendrobatidae", 
        genus: "Phyllobates", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "South America", 

        dominance: "None", 
        socialGroup: null, 
        collectiveExhibit: {min: 1, max: 8}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 0.4, 
        interbirthMonths: 6, 
        juvenileYears: 1, 
        adultYears: 9, 
        elderlyYears: 15, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 26, max: 31}, 
        humidityRange: {min: 80, max: 90}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.insectivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.deforestation, conservationTopics.amphibianExtinctionCrisis], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow skin"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#3 from 2026/07/07."
    }, 

    // --- Zoopedia bundle#4 2026/07/14 ---

    // --- # 23 ---
    oceanSunfish:{
        name: "Ocean Sunfish", 
        latin: "Mola mola", 
        image: "/pz2/images/animals/oceanSunfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMGJhNDg3MGMvU3VuZmlzaF9PY2Vhbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/oceanSunfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0ba4870c/Sunfish_Ocean_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0ba4870c/Sunfish_Ocean_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0ba4870c/Sunfish_Ocean_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/ocean-sunfish", 
        wiki: "https://en.wikipedia.org/wiki/Ocean_sunfish", 
   
        class: "Actinopterygii", 
        order: "Tetraodontiformes", 
        family: "Molidae", 
        genus: "Mola", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 4500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea], 
        nativeRangeMap: "Worldwide", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 40, 
                fertility: 25, 
                immunity: 30
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 30, 
                fertility: 40, 
                immunity: 25
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 25, 
                fertility: 40, 
                immunity: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 3, 
        maxMalesMixed: 2, 
        maxMalesBachelor: 3, 
        maxFemalesMixed: 2, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 0, 
        interbirthMonths: 12, 
        juvenileYears: 6, 
        adultYears: 4, 
        elderlyYears: 10, 
        maturityAge: 6, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 300, 
        deepWaterPerAddAdult: 200, 
        diveDepth: 2, 

        temperatureRange: {min: 10, max: 25}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: null, 
        sandRange: {min: 0, max: 100}, 
        soilRange: {min: 0, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Gelatinous Fish Protein", 
        foodGrade1Cost: 662, 
        foodGrade1CostJuv: 331, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 944, 
        foodGrade2CostJuv: 472, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish, feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.bycatch], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Bubble Blower - Airstone", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Aquatic Feeder - Flakes", 
                value: 1, 
                valueType: "Object"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Sand", 
                value: 75, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Deep Water Surface Area", 
                value: 650, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-white mottled skin with pale underside"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White-grey mottled skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/0ba4870c/Sunfish_Ocean_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "Longfin Batfish", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on Instagram on 2026/06/02, was part of Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 24 ---
    masaiGiraffe:{
        name: "Masai Giraffe", 
        latin: "Giraffa tippelskirchi", 
        image: "/pz2/images/animals/masaiGiraffe.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMjM0ZTliOGMvR2lyYWZmZV9NYXNhaS5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/masaiGiraffe_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/234e9b8c/Giraffe_Masai_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/234e9b8c/Giraffe_Masai_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/234e9b8c/Giraffe_Masai_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/masai-giraffe", 
        wiki: "https://en.wikipedia.org/wiki/Masai_giraffe", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Giraffidae", 
        genus: "Giraffa", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 7000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.denseForest], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.highBrowsers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 4, 
                longevity: 15, 
                fertility: 20, 
                geneticDiversity: 25
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 4, 
                longevity: 15, 
                immunity: 20, 
                geneticDiversity: 25
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 4, 
                longevity: 20, 
                immunity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Female dominance based on age, prefer older males", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 12, 
        maxMalesMixed: 3, 
        maxMalesBachelor: 12, 
        maxFemalesMixed: 9, 
        maxFemalesBachelor: 12, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 14.2, 
        interbirthMonths: 22, 
        juvenileYears: 4, 
        adultYears: 28, 
        elderlyYears: 5, 
        maturityAge: 4, 
        sterilityAge: 32, 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 1500, 
        landPerAddAdult: 125, 
        shelterArea: 25, 
        shelterPerAddAdult: 25, 

        temperatureRange: {min: 12, max: 36}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: {min: 20, max: 90}, 
        sandRange: {min: 10, max: 50}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leaves and Branches", 
        foodGrade1Cost: 939, 
        foodGrade1CostJuv: 469.5, 
        foodGrade2: "+ Hay", 
        foodGrade2Cost: 1317, 
        foodGrade2CostJuv: 658.5, 

        feeders: [feeders.foodCage, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.melonFeeder, foodEnrichment.suspendedHighGrazerFeeder], 
        toyEnrichment: [toyEnrichment.gyro, toyEnrichment.largeBall, toyEnrichment.rubbingPillar, toyEnrichment.skittle], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.tallAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.ecotourism, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Acacia Tree", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Smooth Rock", 
                value: 50, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Spreading Crown", 
                value: 8, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red-brown irregular spots with tan connecting edges"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White coat with faint grey spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/234e9b8c/Giraffe_Masai_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: ["African Savannah Elephant", ""], 

        album: null, 

        notes: "Revealed and confirmed in the gameplay trailer and the official website news on 2026/06/07, was part of Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 25 ---
    aardvark:{
        name: "Aardvark", 
        latin: "Orycteropus afer", 
        image: "/pz2/images/animals/aardvark.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYzEwNjZhMTkvQWFyZHZhcmsuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODgzYWY0YmQtOGM0Yy00MTQzLTg4ZjAtMWI4ODQyZDg4NjAxIn19", 
        headshot: "/pz2/images/animal_headshots/aardvark_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c1066a19/Aardvark_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c1066a19/Aardvark_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c1066a19/Aardvark_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/aardvark", 
        wiki: "https://en.wikipedia.org/wiki/Aardvark", 
   
        class: "Mammalia", 
        order: "Tubulidentata", 
        family: "Orycteropodidae", 
        genus: "Orycteropus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 3500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.savannah, ecosystems.shrubland], 
        speciesRoles: [speciesRoles.smallPrey, speciesRoles.soilRooters, speciesRoles.terrestrialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1
            }, 
            solitaryMale: {
                males: 1
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 2, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 7, 
        interbirthMonths: 17, 
        juvenileYears: 2, 
        adultYears: 14, 
        elderlyYears: 12, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 160, 
        landPerAddAdult: 80, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 25}, 
        grassRange: {min: 20, max: 70}, 
        sandRange: {min: 0, max: 30}, 
        soilRange: {min: 20, max: 50}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 450, 
        foodGrade1CostJuv: 225, 
        foodGrade2: "+ Mealworms", 
        foodGrade2Cost: 625, 
        foodGrade2CostJuv: 312.5, 

        feeders: [feeders.foodBowl, feeders.groundWaterFountain], 
        shelters: [shelters.animalBurrow, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.dogBall, foodEnrichment.melonFeeder, foodEnrichment.naturalTermiteMound, foodEnrichment.slowFeeder, foodEnrichment.termiteMound], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.herbScentMarker, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.insectivoreDiet, 
        conservationThreats: [conservationTopics.foodScarcity, conservationTopics.landSharingvsLandSparing], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: true, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Animal Burrow", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Bushes", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Natural Termite Mound", 
                value: 2, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Heavy Soil", 
                value: 25, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Sandy-pink skin, sparse dark blonde fur"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Pink-grey skin, sparse blonde fur"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Pink-brown skin, sparse brown fur"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c1066a19/Aardvark_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Meerkat"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 26 ---
    gemsbok:{
        name: "Gemsbok", 
        latin: "Oryx gazella", 
        image: "/pz2/images/animals/gemsbok.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOTM4OTY5NTQvT3J5eF9HZW1zYm9rLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/gemsbok_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/93896954/Oryx_Gemsbok_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/93896954/Oryx_Gemsbok_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/93896954/Oryx_Gemsbok_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/gemsbok", 
        wiki: "https://en.wikipedia.org/wiki/Gemsbok", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Oryx", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "Southwest Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.savannah], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 5, 
                longevity: 15, 
                fertility: 20, 
                geneticDiversity: 25
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 3, 
                longevity: 20, 
                immunity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "1 dominant male per group", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 5, 
        groupMixedMax: 10, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 10, 
        maxFemalesMixed: 9, 
        maxFemalesBachelor: 10, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.5, 
        interbirthMonths: 10, 
        juvenileYears: 2, 
        adultYears: 14, 
        elderlyYears: 7, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 270, 
        landPerAddAdult: 40, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 30, max: 100}, 
        grassLong: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 253, 
        foodGrade1CostJuv: 126.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 350, 
        foodGrade2CostJuv: 175, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.dogBall, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.humanWildlifeConflict, conservationTopics.speciesReintroduction], 
        ambience: conservationTopics.desertEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Shrub", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Trees", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Grazing Ball Feeder", 
                value: 2, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-brown coat with black and white markings"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light brown coat with black and white markings"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown coat with black and white markings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/93896954/Oryx_Gemsbok_headshot_Albino.png"
            }, 
            erythristic: {
                name: "Erythristic", 
                description: "Erythristic: Golden coat with white markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/93896954/Oryx_Gemsbok_headshot_Erythristic.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 27 ---
    bluntheadCichlid:{
        name: "Blunthead Cichlid", 
        latin: "Tropheus moorii", 
        image: "/pz2/images/animals/bluntheadCichlid.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNTZhNTY4MTgvQ2ljaGxpZF9CbHVudGhlYWQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiODgzYWY0YmQtOGM0Yy00MTQzLTg4ZjAtMWI4ODQyZDg4NjAxIn19", 
        headshot: "/pz2/images/animal_headshots/bluntheadCichlid_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/blunthead-cichlid", 
        wiki: "https://en.wikipedia.org/wiki/Tropheus_moorii", 
   
        class: "Actinopterygii", 
        order: "Cichliformes", 
        family: "Cichlidae", 
        genus: "Tropheus", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.swamp], 
        speciesRoles: [speciesRoles.underwaterGrazers, speciesRoles.smallUnderwaterPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Size determines dominance", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 15}, 
        collectiveAquarium: {min: 15, max: 40}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 1, 
        interbirthMonths: 5, 
        juvenileYears: 1, 
        adultYears: 9, 
        elderlyYears: 12, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 24, max: 27}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 120, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 164, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.climateChange, conservationTopics.overexploitation], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Chimba morph: Ochre body with dark red banding and fins"
            }
        }, 

        colourmorphs: {
            nkonde: {
                name: "Nkonde", 
                description: "Nkonde 'Yellow Rainbow' morph: Yellow body with orange-red head", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot_Albino.png"
            }, 
            chaitika: {
                name: "Chaitika", 
                description: "Chaitika 'Blue Rainbow' morph: White body with brown banding and blue fins", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot_Erythristic.png"
            }, 
            kasanga: {
                name: "Kasanga", 
                description: "Kasanga 'Red Rainbow' morph: Yellow body with red-blue head and fins", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot_Leucistic.png"
            }, 
            murago: {
                name: "Murago", 
                description: "Murago morph: Brown body with pale yellow banding and spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot_Melanistic.png"
            }, 
            bemba: {
                name: "Bemba", 
                description: "Bemba morph: Black body with bright orange band", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56a56818/Cichlid_Blunthead_headshot_Axanthic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Boeseman's Rainbowfish", "Clown Loach", ""], 

        album: null, 

        notes: "Teased on 2026/07/10 with 'Guess the Animal' and revealed via Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 28 ---
    giantMalaysianLeafInsect:{
        name: "Giant Malaysian Leaf Insect", 
        latin: "Phyllium giganteum", 
        image: "/pz2/images/animals/giantMalaysianLeafInsect.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOTc5YmU1Y2QvSW5zZWN0X0dpYW50TWFsYXlzaWFuTGVhZi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ODNhZjRiZC04YzRjLTQxNDMtODhmMC0xYjg4NDJkODg2MDEifX0=", 
        headshot: "/pz2/images/animal_headshots/giantMalaysianLeafInsect_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/979be5cd/Insect_GiantMalaysianLeaf_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/979be5cd/Insect_GiantMalaysianLeaf_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/giant-malaysian-leaf-insect", 
        wiki: "https://en.wikipedia.org/wiki/Pulchriphyllium_giganteum", 
   
        class: "Insecta", 
        order: "Phasmatodea", 
        family: "Phylliidae", 
        genus: "Pulchriphyllium", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.notEvaluated, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Southeast Asia", 

        dominance: "None", 
        socialGroup: null, 
        collectiveExhibit: {min: 1, max: 20}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 9, 
        interbirthMonths: 3, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 2, 
        maturityAge: 0.7, 
        sterilityAge: "Death", 

        temperatureRange: {min: 22, max: 30}, 
        humidityRange: {min: 50, max: 70}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: null, 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Green body with rusty spots"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 29 ---
    fireSalamander:{
        name: "Fire Salamander", 
        latin: "Salamandra salamandra", 
        image: "/pz2/images/animals/fireSalamander.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvM2U1N2U1MjkvU2FsYW1hbmRlcl9GaXJlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijg4M2FmNGJkLThjNGMtNDE0My04OGYwLTFiODg0MmQ4ODYwMSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/fireSalamander_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3e57e529/Salamander_Fire_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3e57e529/Salamander_Fire_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/fire-salamander", 
        wiki: "https://en.wikipedia.org/wiki/Fire_salamander", 
   
        class: "Amphibia", 
        order: "Urodela", 
        family: "Salamandridae", 
        genus: "Salamandra", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe], 
        biomes: [biomes.temperate, biomes.wetlands], 
        nativeRangeMap: "Europe", 

        dominance: "None, though male aggression may occur over access to food or mates", 
        socialGroup: null, 
        matingSeason: [matingSeason.autumn, matingSeason.winter], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 6, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 3.5, 
        interbirthMonths: 9, 
        juvenileYears: 5, 
        adultYears: 9, 
        elderlyYears: 24, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        temperatureRange: {min: 15, max: 24}, 
        humidityRange: {min: 60, max: 75}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.infectiousDisease, conservationTopics.amphibianExtinctionCrisis], 
        ambience: conservationTopics.forestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black skin with elongated yellow spots"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Dark pink skin with elongated yellow spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3e57e529/Salamander_Fire_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#4 from 2026/07/14."
    }, 
    // --- # 30 ---
    africanLeopard:{
        name: "African Leopard", 
        latin: "Panthera pardus pardus", 
        image: "/pz2/images/animals/africanLeopard.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNTZhYjg2MGIvTGVvcGFyZF9BZnJpY2FuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/africanLeopard_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56ab860b/Leopard_African_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56ab860b/Leopard_African_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56ab860b/Leopard_African_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/african-leopard", 
        wiki: "https://en.wikipedia.org/wiki/African_leopard", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Felidae", 
        genus: "Panthera", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 6000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.tropical], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.wetland, ecosystems.denseForest, ecosystems.riverine], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 20, 
                immunity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15, 
                immunity: 20
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 3.2, 
        interbirthMonths: 21, 
        juvenileYears: 2, 
        adultYears: 12, 
        elderlyYears: 5, 
        maturityAge: 2.5, 
        sterilityAge: 15, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 705, 
        landPerAddAdult: 110, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        climbableArea: 45, 
        climbablePerAddAdult: 15, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 10, max: 90}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 60}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 848, 
        foodGrade1CostJuv: 424, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 1202, 
        foodGrade2CostJuv: 601, 

        feeders: [feeders.foodTray, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.rotationLineFeeder], 
        toyEnrichment: [toyEnrichment.fireHoseBall, toyEnrichment.preyScentedSack, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.scratchingPost, toyEnrichment.smallBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.jumpingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.fip, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Restraint Feeder", 
                value: 1, 
                valueType: "Object"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 5, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Scratching Post", 
                value: 1, 
                valueType: "Object"
            }, 
            req5: {
                requirement: "Climbing Area", 
                value: 100, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow fur with black-beige rosettes"
            }
        }, 

        colourmorphs: {
            erythristic: {
                name: "Erythristic", 
                description: "Erythristic: Pale fur with red-brown rosettes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56ab860b/Leopard_African_headshot_Erythristic.png"
            }, 
            melanistic: {
                name: "Melanistic", 
                description: "Melanistic: Black-brown fur with dark rosettes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/56ab860b/Leopard_African_headshot_Melanistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the animal spotlight and its own special Zoopedia drop on 2026/07/16 (shortly after Zoopedia Bundle#4)."
    }, 

    // --- Zoopedia bundle#5 2026/07/21 --- 

    // --- # 31 ---
    ocellatedEagleRay:{
        name: "Ocellated Eagle Ray", 
        latin: "Aetobatus ocellatus", 
        image: "/pz2/images/animals/ocellatedEagleRay.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMmExY2IyMmMvUmF5X1Nwb3R0ZWRFYWdsZS5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI1MWM2MTE3OC1iMmU1LTRjOWMtOWFkOC0zZDk1NDQwNGQzZGQifX0=", 
        headshot: "/pz2/images/animal_headshots/ocellatedEagleRay_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2a1cb22c/Ray_SpottedEagle_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2a1cb22c/Ray_SpottedEagle_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2a1cb22c/Ray_SpottedEagle_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/ocellated-eagle-ray", 
        wiki: "https://en.wikipedia.org/wiki/Aetobatus_ocellatus", 
   
        class: "Chondrichthyes", 
        order: "Myliobatiformes", 
        family: "Aetobatidae", 
        genus: "Aetobatus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 3500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.estuarine, biomes.openSea, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 3, 
                females: 3, 
                fertility: 30, 
                immunity: 20, 
                geneticDiversity: 30
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 20
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.fever, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 16, 
        maxMalesMixed: 16, 
        maxMalesBachelor: 16, 
        maxFemalesMixed: 16, 
        maxFemalesBachelor: 16, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 12, 
        interbirthMonths: 12, 
        juvenileYears: 5, 
        adultYears: 13, 
        elderlyYears: 12, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 180, 
        deepWaterPerAddAdult: 45, 
        diveDepth: 2, 

        temperatureRange: {min: 24, max: 27}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: null, 
        sandRange: {min: 50, max: 100}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Clams and Crustaceans", 
        foodGrade1Cost: 478, 
        foodGrade1CostJuv: 239, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 672, 
        foodGrade2CostJuv: 336, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        foodEnrichment: [foodEnrichment.forageTray], 
        toyEnrichment: [toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.latticeBall], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.sharkandRayEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.overexploitation], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Bubble Blower - Airstone", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Fine Sand", 
                value: 50, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Forage Tray", 
                value: 2, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Large Indo-Pacific Reef animals", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black back with white rosettes, white belly"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Brown back with white rosettes, white belly"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown back with white rosettes, white belly"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White body", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2a1cb22c/Ray_SpottedEagle_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 
        neutralRelationships: ["Red Lionfish"], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed on Instagram on 2026/06/11, was part of Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 32 ---
    redLionfish:{
        name: "Red Lionfish", 
        latin: "Pterois volitans", 
        image: "/pz2/images/animals/redLionfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYWZiMTlhMzQvTGlvbmZpc2hfUmVkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/redLionfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/afb19a34/Lionfish_Red_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/afb19a34/Lionfish_Red_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/afb19a34/Lionfish_Red_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/red-lionfish", 
        wiki: "https://en.wikipedia.org/wiki/Red_lionfish", 
   
        class: "Actinopterygii", 
        order: "Perciformes", 
        family: "Scorpaenidae", 
        genus: "Pterois", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.estuarine, biomes.reef], 
        nativeRangeMap: "Western Indo-Pacific Ocean", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 20
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Male dominance based on size", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 1, 
        groupMixedMax: 20, 
        maxMalesMixed: 19, 
        maxMalesBachelor: 20, 
        maxFemalesMixed: 19, 
        maxFemalesBachelor: 20, 

        offspringPerMating: {min: 1, max: 5}, 
        preBirthMonths: 0, 
        interbirthMonths: 6, 
        juvenileYears: 1, 
        adultYears: 8, 
        elderlyYears: 11, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 16, 
        deepWaterPerAddAdult: 16, 
        diveDepth: 2, 

        temperatureRange: {min: 22, max: 28}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: null, 
        sandRange: {min: 30, max: 80}, 
        sandFine: {min: 25, max: 80}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 20, max: 70}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Krill", 
        foodGrade1Cost: 177, 
        foodGrade1CostJuv: 88.5, 
        foodGrade2: "+ Small Whole Fish", 
        foodGrade2Cost: 242, 
        foodGrade2CostJuv: 121, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.bubbleBlowerAirstone], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 20, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Coral", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Coarse Sand", 
                value: 30, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Smooth Rock", 
                value: 30, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "White body with orange-red stripes and spots"
            }, 
            standardLight: {
                name: "Standard", 
                description: "White body with light red stripes and spots"
            }, 
            standardDark: {
                name: "Standard", 
                description: "White body with dark red stripes and spots"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocellated Eagle Ray", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "", "Schooling Bannerfish", "Yellow Tang"], 

        album: null, 

        notes: "Teased on 2026/07/16 with 'Guess the Animal' and revealed in the feature focus and via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 33 ---
    blacktipReefShark:{
        name: "Blacktip Reef Shark", 
        latin: "Carcharhinus melanopterus", 
        image: "/pz2/images/animals/blacktipReefShark.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZmJkOWRiZjUvU2hhcmtfQmxhY2t0aXBSZWVmLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/blacktipReefShark_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fbd9dbf5/Shark_BlacktipReef_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fbd9dbf5/Shark_BlacktipReef_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fbd9dbf5/Shark_BlacktipReef_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/blacktip-reef-shark", 
        wiki: "https://en.wikipedia.org/wiki/Blacktip_reef_shark", 
   
        class: "Chondrichthyes", 
        order: "Carcharhiniformes", 
        family: "Carcharhinidae", 
        genus: "Carcharhinus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 4000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.mangrove, biomes.estuarine, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 30
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Largest individual in congregations adopts leadership role", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 10, 
        maxMalesMixed: 9, 
        maxMalesBachelor: 10, 
        maxFemalesMixed: 9, 
        maxFemalesBachelor: 10, 

        offspringPerMating: {min: 2, max: 5}, 
        preBirthMonths: 9, 
        interbirthMonths: 3, 
        juvenileYears: 6, 
        adultYears: 3, 
        elderlyYears: 5, 
        maturityAge: 6.5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 210, 
        deepWaterPerAddAdult: 105, 
        diveDepth: 2, 

        temperatureRange: {min: 22, max: 28}, 
        plantCoverage: {min: 20, max: 80}, 
        grassRange: null, 
        sandRange: null, 
        sandFine: {min: 20, max: 100}, 
        sandCoarse: {min: 0, max: 5}, 
        soilRange: {min: 0, max: 5}, 
        rockRange: {min: 0, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Whole Fish", 
        foodGrade1Cost: 520, 
        foodGrade1CostJuv: 260, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 725, 
        foodGrade2CostJuv: 362.5, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.latticeBall, toyEnrichment.waterHoop], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.sharkandRayEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.bycatch, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Coral", 
                value: 10, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Indo-Pacific Reef Shoals Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: { 
            standard: {
                name: "Standard", 
                description: "Brown-grey skin, white belly, black fin tips"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey skin, white belly, black fin tips"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark grey skin, white belly, black fin tips"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White skin, black fin tips", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fbd9dbf5/Shark_BlacktipReef_headshot_Albino.png"
            }, 
            piebald: {
                name: "Piebald", 
                description: "Piebald: Brown-grey and white mottled skin, white belly, black fin tips", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fbd9dbf5/Shark_BlacktipReef_headshot_Piebald.png"
            }
        }, 

        thrivingRelationships: ["Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Golden Trevally", "", "Indo-Pacific Sergeant", "Longfin Batfish", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Schooling Bannerfish", "", "Yellow Tang"], 
        neutralRelationships: ["Blackspotted Puffer", "Clown Triggerfish", "Dolphinfish", "", "Hawksbill Turtle", "Humphead Wrasse", "Indo-Pacific Leopard Shark", "", "Ocellated Eagle Ray", "Red Lionfish", "Sailfin Snapper", ""], 

        album: null, 

        notes: "Revealed and confirmed in the feature focus and via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 34 ---
    springbok:{
        name: "Springbok", 
        latin: "Antidorcas marsupialis", 
        image: "/pz2/images/animals/springbok.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOGY4ZGU4Y2IvQW50ZWxvcGVfU3ByaW5nYm9rLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/springbok_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/springbok", 
        wiki: "https://en.wikipedia.org/wiki/Springbok", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Antidorcas", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "Southern Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.grassland, ecosystems.savannah], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 3, 
                females: 6
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Territorial males with female harem", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 3, 
        groupMixedMax: 36, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 36, 
        maxFemalesMixed: 35, 
        maxFemalesBachelor: 36, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 6, 
        interbirthMonths: 6, 
        juvenileYears: 1, 
        adultYears: 5, 
        elderlyYears: 8, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 425, 
        landPerAddAdult: 55, 
        shelterArea: 11, 
        shelterPerAddAdult: 11, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 40}, 
        grassRange: {min: 30, max: 100}, 
        grassLong: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 10}, 
        soilRange: {min: 10, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 164, 
        foodGrade1CostJuv: 82, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 220, 
        foodGrade2CostJuv: 110, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederSmall, foodEnrichment.dogBall, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder, foodEnrichment.veggieJellyCake], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.ecotourism], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Grab Ball", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Shrub", 
                value: 8, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Tan coat with dark brown markings and white belly"
            }
        }, 

        colourmorphs: {
            whiteMorph: {
                name: "White Morph", 
                description: "White springbok: White coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Albino.png"
            }, 
            coffeeMorph: {
                name: "Coffee Morph", 
                description: "Coffee: Brown coat with dark brown markings and white belly", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Erythristic.png"
            }, 
            ivoryMorph: {
                name: "Ivory Morph", 
                description: "Ivory: Off-white coat with tan markings and white belly", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Leucistic.png"
            }, 
            blackMorph: {
                name: "Black Morph", 
                description: "Black springbok: Dark brown coat with black markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Melanistic.png"
            }, 
            copperMorph: {
                name: "Copper Morph", 
                description: "Copper springbok: Tan coat with dark brown markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Axanthic.png"
            }, 
            kingMorph: {
                name: "King Morph", 
                description: "King springbok: White pied coat with dark flank markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f8de8cb/Antelope_Springbok_headshot_Piebald.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 35 ---
    gharial:{
        name: "Gharial", 
        latin: "Gavialis gangeticus", 
        image: "/pz2/images/animals/gharial.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjQ4NzBjNDMvR2hhcmlhbC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI1MWM2MTE3OC1iMmU1LTRjOWMtOWFkOC0zZDk1NDQwNGQzZGQifX0=", 
        headshot: "/pz2/images/animal_headshots/gharial_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/64870c43/Gharial_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/64870c43/Gharial_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/64870c43/Gharial_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/gharial", 
        wiki: "https://en.wikipedia.org/wiki/Gharial", 
   
        class: "Reptilia", 
        order: "Crocodilia", 
        family: "Gavialidae", 
        genus: "Gavialis", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 3500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical, biomes.wetlands, biomes.lakesRivers], 
        nativeRangeMap: "Asia - Indian subcontinent", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 30
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Male dominance over breeding sites", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.winter], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 7, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 6, 
        maxFemalesBachelor: 7, 

        offspringPerMating: {min: 2, max: 9}, 
        preBirthMonths: 3, 
        interbirthMonths: 10, 
        juvenileYears: 16, 
        adultYears: 34, 
        elderlyYears: 15, 
        maturityAge: 16, 
        sterilityAge: 50, 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 110, 
        landPerAddAdult: 16, 
        waterArea: 300, 
        waterPerAddAdult: 30, 
        deepWaterArea: 120, 
        deepWaterPerAddAdult: 52, 
        diveDepth: 3, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 80}, 
        grassRange: null, 
        grassShort: {min: 0, max: 40}, 
        sandRange: {min: 40, max: 100}, 
        soilRange: {min: 0, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Small Whole Fish", 
        foodGrade1Cost: 489, 
        foodGrade1CostJuv: 244.5, 
        foodGrade2: "+ Freshwater Crustaceans", 
        foodGrade2Cost: 691, 
        foodGrade2CostJuv: 345.5, 

        feeders: [feeders.foodTray, feeders.aquaticFeederFish, feeders.groundWaterFountain], 
        shelters: [shelters.buriedNest, shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish], 
        toyEnrichment: [toyEnrichment.mudBath, toyEnrichment.platformFloats, toyEnrichment.rubberDuck, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.smallBall, toyEnrichment.smallBubbleMachine, toyEnrichment.waterJet, toyEnrichment.waterJetRock], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.habitatLoss, conservationTopics.bycatch, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.nematodiasis, diseases.nileCrocodilePoxvirus, diseases.salmonellosis, diseases.streptococcosis, diseases.ulcerativeDermatitis, diseases.ulcerativeStomatitis, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Shelter Space", 
                value: 35, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Water Jet", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Platform Floats", 
                value: 1, 
                valueType: "Object"
            }, 
            req5: {
                requirement: "Fine Sand", 
                value: 60, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey and yellow scaled skin with dark markings"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Light grey scaled skin with black markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/64870c43/Gharial_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 36 ---
    schoolingBannerfish:{
        name: "Schooling Bannerfish", 
        latin: "Heniochus diphreutes", 
        image: "/pz2/images/animals/schoolingBannerfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMWY4YjExYWQvQmFubmVyZmlzaF9TY2hvb2xpbmcuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNTFjNjExNzgtYjJlNS00YzljLTlhZDgtM2Q5NTQ0MDRkM2RkIn19", 
        headshot: "/pz2/images/animal_headshots/schoolingBannerfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1f8b11ad/Bannerfish_Schooling_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1f8b11ad/Bannerfish_Schooling_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1f8b11ad/Bannerfish_Schooling_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/schooling-bannerfish", 
        wiki: "https://en.wikipedia.org/wiki/Schooling_bannerfish", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Chaetodontidae", 
        genus: "Heniochus", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 10}, 
        collectiveAquarium: {min: 40, max: 60}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 1, 
        adultYears: 7, 
        elderlyYears: 10, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 24, max: 28}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 121, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 165, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.habitatLoss, conservationTopics.climateChange], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black-white vertical banding and yellow fins"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 37 ---
    africanTigerfish:{
        name: "African Tigerfish", 
        latin: "Hydrocynus vittatus", 
        image: "/pz2/images/animals/africanTigerfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMjI2OGNmZDEvVGlnZXJmaXNoX0FmcmljYW4uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNTFjNjExNzgtYjJlNS00YzljLTlhZDgtM2Q5NTQ0MDRkM2RkIn19", 
        headshot: "/pz2/images/animal_headshots/africanTigerfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2268cfd1/Tigerfish_African_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2268cfd1/Tigerfish_African_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2268cfd1/Tigerfish_African_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/african-tigerfish", 
        wiki: "https://en.wikipedia.org/wiki/Hydrocynus_vittatus", 
   
        class: "Actinopterygii", 
        order: "Characiformes", 
        family: "Alestidae", 
        genus: "Hydrocynus", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Africa", 
        wildlifeReserves:[wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.swamp], 
        speciesRoles: [speciesRoles.underwaterPredators], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 6}, 
        collectiveAquarium: {min: 10, max: 20}, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 2, 
        adultYears: 17, 
        elderlyYears: 20, 
        maturityAge: 2.5, 
        sterilityAge: "Death", 

        deepWaterArea: 100, 
        deepWaterPerAddAdult: 30, 

        temperatureRange: {min: 22, max: 30}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Fish Cuts", 
        foodGrade1Cost: 132, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 184, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFish], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.pollution, conservationTopics.overexploitation], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brass and black scales and yellow-red fins"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed and confirmed in the feature focus and via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 38 ---
    gilaMonster:{
        name: "Gila Monster", 
        latin: "Heloderma suspectum", 
        image: "/pz2/images/animals/gilaMonster.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNTM4MzBlYzAvTGl6YXJkX0dpbGFNb25zdGVyLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/gilaMonster_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/53830ec0/Lizard_GilaMonster_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/53830ec0/Lizard_GilaMonster_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/gila-monster", 
        wiki: "https://en.wikipedia.org/wiki/Gila_monster", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Helodermatidae", 
        genus: "Heloderma", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.xericShallow, exhibitTerrain.xericDeep], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.nearThreatened, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.desert], 
        nativeRangeMap: "North America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 9, 
        interbirthMonths: 3, 
        juvenileYears: 4, 
        adultYears: 16, 
        elderlyYears: 30, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        temperatureRange: {min: 24, max: 32}, 
        humidityRange: {min: 15, max: 25}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.desertEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Beige skin with black markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#5 from 2026/07/21."
    }, 
    // --- # 39 ---
    boaConstrictor:{
        name: "Boa Constrictor", 
        latin: "Boa constrictor", 
        image: "/pz2/images/animals/boaConstrictor.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjExOTM4ZTAvQ29uc3RyaWN0b3JfQm9hLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjUxYzYxMTc4LWIyZTUtNGM5Yy05YWQ4LTNkOTU0NDA0ZDNkZCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/boaConstrictor_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/611938e0/Constrictor_Boa_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/611938e0/Constrictor_Boa_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/boa-constrictor", 
        wiki: "https://en.wikipedia.org/wiki/Boa_constrictor", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Boidae", 
        genus: "Boa", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.northAmerica, nativeRange.southAmerica], 
        biomes: [biomes.grassland, biomes.tropical], 
        nativeRangeMap: "South America, Central America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 4, 
        interbirthMonths: 20, 
        juvenileYears: 3, 
        adultYears: 17, 
        elderlyYears: 40, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        temperatureRange: {min: 23, max: 31}, 
        humidityRange: {min: 60, max: 80}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown and tan reticulated body"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Yellow and white reticulated body", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/611938e0/Constrictor_Boa_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#5 from 2026/07/21."
    }, 

    // --- Zoopedia bundle#6 2026/07/28 --- 

    // --- # 40 ---
    reticulatedGiraffe:{
        name: "Reticulated Giraffe", 
        latin: "Giraffa reticulata", 
        image: "/pz2/images/animals/reticulatedGiraffe.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNWMzODhmNzgvR2lyYWZmZV9SZXRpY3VsYXRlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiIyMjgyYzRlNi0zN2Q2LTRmOWYtODlhMC01NDIyZTg0MGI4NjQifX0=", 
        headshot: "/pz2/images/animal_headshots/reticulatedGiraffe_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5c388f78/Giraffe_Reticulated_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5c388f78/Giraffe_Reticulated_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5c388f78/Giraffe_Reticulated_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/reticulated-giraffe", 
        wiki: "https://en.wikipedia.org/wiki/Reticulated_giraffe", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Giraffidae", 
        genus: "Giraffa", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 6500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.denseForest], 
        speciesRoles: [speciesRoles.highBrowsers, speciesRoles.terrestrialSeedDispersers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 4, 
                fertility: 15, 
                geneticDiversity: 20
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 4, 
                longevity: 15, 
                immunity: 20
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 4, 
                longevity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Female dominance based on age, prefer older males", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 12, 
        maxMalesMixed: 3, 
        maxMalesBachelor: 12, 
        maxFemalesMixed: 9, 
        maxFemalesBachelor: 12, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 14.2, 
        interbirthMonths: 22, 
        juvenileYears: 4, 
        adultYears: 28, 
        elderlyYears: 3, 
        maturityAge: 4, 
        sterilityAge: 32, 

        barrierStrength: 3, 
        barrierHeight: 2, 
        landArea: 1500, 
        landPerAddAdult: 125, 
        shelterArea: 25, 
        shelterPerAddAdult: 25, 

        temperatureRange: {min: 12, max: 36}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: {min: 20, max: 90}, 
        sandRange: {min: 10, max: 50}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leaves and Branches", 
        foodGrade1Cost: 838, 
        foodGrade1CostJuv: 419, 
        foodGrade2: "+ Hay", 
        foodGrade2Cost: 1165, 
        foodGrade2CostJuv: 582.5, 

        feeders: [feeders.foodCage, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.melonFeeder, foodEnrichment.suspendedHighGrazerFeeder], 
        toyEnrichment: [toyEnrichment.gyro, toyEnrichment.largeBall, toyEnrichment.rubbingPillar, toyEnrichment.skittle], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.tallAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecotourism], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Acacia Tree", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Smooth Rock", 
                value: 50, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Spreading Crown", 
                value: 8, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red-brown polygonal spots with white connecting edges"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White coat with faint grey spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5c388f78/Giraffe_Reticulated_headshot_Albino.png"
            }, 
            spotless: {
                name: "Spotless", 
                description: "Spotless: Red-brown fur", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5c388f78/Giraffe_Reticulated_headshot_Erythristic.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: ["African Savannah Elephant", ""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 41 ---
    blackspottedPuffer:{
        name: "Blackspotted Puffer", 
        latin: "Arothron nigropunctatus", 
        image: "/pz2/images/animals/blackspottedPuffer.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNDUzOGQ3MzIvUHVmZmVyX0JsYWNrc3BvdHRlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiIyMjgyYzRlNi0zN2Q2LTRmOWYtODlhMC01NDIyZTg0MGI4NjQifX0=", 
        headshot: "/pz2/images/animal_headshots/blackspottedPuffer_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/blackspotted-puffer", 
        wiki: "https://en.wikipedia.org/wiki/Blackspotted_puffer", 
   
        class: "Actinopterygii", 
        order: "Tetraodontiformes", 
        family: "Tetraodontidae", 
        genus: "Arothron", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and lagoons", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 20
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Males fight for territories and access to females", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 3, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 5}, 
        preBirthMonths: 0, 
        interbirthMonths: 12, 
        juvenileYears: 2, 
        adultYears: 5, 
        elderlyYears: 3, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1, 
        deepWaterArea: 16, 
        deepWaterPerAddAdult: 40, 
        diveDepth: 2, 

        temperatureRange: {min: 23, max: 27}, 
        plantCoverage: {min: 20, max: 80}, 
        grassRange: null, 
        sandRange: {min: 30, max: 80}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 20, max: 70}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Krill", 
        foodGrade1Cost: 190, 
        foodGrade1CostJuv: 95, 
        foodGrade2: "+ Clams and Crustaceans", 
        foodGrade2Cost: 263, 
        foodGrade2CostJuv: 131.5, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.forageTray], 
        toyEnrichment: [toyEnrichment.bubbleBlowerAirstone, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 15, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Ocean Bed", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Deep Water Surface Area", 
                value: 120, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Light-grey body with black spots"
            }, 
            standardLight: {
                name: "Standard", 
                description: "White body with black spots"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Grey body with black spots"
            }
        }, 

        colourmorphs: {
            yellowMorph: {
                name: "Yellow Morph", 
                description: "Yellow Morph: Yellow with black spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_headshot_Albino.png"
            }, 
            blueMorph: {
                name: "Blue Morph", 
                description: "Blue Morph: Blue with black spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_headshot_Erythristic.png"
            }, 
            piebald: {
                name: "Piebald", 
                description: "Piebald: Yellow blotches and black spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4538d732/Puffer_Blackspotted_headshot_Piebald.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed on the official website news, was part of Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 42 ---
    pacificSardine:{
        name: "Pacific Sardine", 
        latin: "Sardinops sagax", 
        image: "/pz2/images/animals/pacificSardine.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZTgxZTQxNGUvU2FyZGluZV9QYWNpZmljLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjIyODJjNGU2LTM3ZDYtNGY5Zi04OWEwLTU0MjJlODQwYjg2NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/pacificSardine_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e81e414e/Sardine_Pacific_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e81e414e/Sardine_Pacific_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e81e414e/Sardine_Pacific_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/pacific-sardine", 
        wiki: "https://en.wikipedia.org/wiki/Sardinops", 
   
        class: "Actinopterygii", 
        order: "Clupeiformes", 
        family: "Alosidae", 
        genus: "Sardinops", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea], 
        nativeRangeMap: "Pacific Ocean, Indian Ocean and Atlantic Ocean", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 35
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveAquarium: {min: 40, max: 100}, 
        matingSeason: [matingSeason.winter, matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 3, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 3, 
        adultYears: 4, 
        elderlyYears: 13, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 15, max: 26}, 
        plantCoverage: {min: 0, max: 10}, 

        foodGrade1: "Fishmeal", 
        foodGrade1Cost: 124, 
        foodGrade2: "+ Vitamin and Mineral Supplements", 
        foodGrade2Cost: 171, 

        salinity: [salinity.brackish, salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation], 
        ambience: conservationTopics.oceanEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Dark blue back and silver sides with black spots"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 43 ---
    goldenTrevally:{
        name: "Golden Trevally", 
        latin: "Gnathanodon speciosus", 
        image: "/pz2/images/animals/goldenTrevally.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYTViNTEyYmYvVHJldmFsbHlfR29sZGVuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjIyODJjNGU2LTM3ZDYtNGY5Zi04OWEwLTU0MjJlODQwYjg2NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/goldenTrevally_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a5b512bf/Trevally_Golden_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a5b512bf/Trevally_Golden_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a5b512bf/Trevally_Golden_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/golden-trevally", 
        wiki: "https://en.wikipedia.org/wiki/Golden_trevally", 
   
        class: "Actinopterygii", 
        order: "Carangiformes", 
        family: "Carangidae", 
        genus: "Gnathanodon", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.estuarine, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 35
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveAquarium: {min: 15, max: 30}, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 2, 
        adultYears: 12, 
        elderlyYears: 10, 
        maturityAge: 2.5, 
        sterilityAge: "Death", 

        deepWaterArea: 100, 
        deepWaterPerAddAdult: 30, 

        temperatureRange: {min: 24, max: 30}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Crustaceans", 
        foodGrade1Cost: 129, 
        foodGrade2: "+ Whole Fish", 
        foodGrade2Cost: 179, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.habitatLoss, conservationTopics.overexploitation], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-white vertical banding with yellow fins"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07, was part of Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 44 ---
    clownLoach:{
        name: "Clown Loach", 
        latin: "Chromobotia macracanthus", 
        image: "/pz2/images/animals/clownLoach.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMTI0OTA5OTcvTG9hY2hfQ2xvd24uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiMjI4MmM0ZTYtMzdkNi00ZjlmLTg5YTAtNTQyMmU4NDBiODY0In19", 
        headshot: "/pz2/images/animal_headshots/clownLoach_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/12490997/Loach_Clown_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/12490997/Loach_Clown_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/12490997/Loach_Clown_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/clown-loach", 
        wiki: "https://en.wikipedia.org/wiki/Clown_loach", 
   
        class: "Actinopterygii", 
        order: "Cypriniformes", 
        family: "Botiidae", 
        genus: "Chromobotia", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Asia", 
        wildlifeReserves: [wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.forestSwamp, ecosystems.river], 
        speciesRoles: [speciesRoles.underwaterPredators], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 8}, 
        collectiveAquarium: {min: 5, max: 20}, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 3, 
        juvenileYears: 3, 
        adultYears: 16, 
        elderlyYears: 20, 
        maturityAge: 3.5, 
        sterilityAge: "Death", 

        deepWaterArea: 100, 
        deepWaterPerAddAdult: 30, 

        temperatureRange: {min: 25, max: 30}, 
        plantCoverage: {min: 30, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 120, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 164, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.overexploitation], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow-black banded body, red fins"
            }
        }, 

        colourmorphs: {
            partLeucistic: {
                name: "Part Leucistic", 
                description: "Part Leucistic: Yellow-pink banded body, orange fins", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/12490997/Loach_Clown_headshot_Albino.png"
            }, 
            oliveMorph: {
                name: "Olive Morph", 
                description: "Olive-black banded body, red fins", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/12490997/Loach_Clown_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blunthead Cichlid", "Boeseman's Rainbowfish", ""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 45 ---
    americanBullfrog:{
        name: "American Bullfrog", 
        latin: "Aquarana catesbeianus", 
        image: "/pz2/images/animals/americanBullfrog.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjUzNjdiZTcvRnJvZ19BbWVyaWNhbkJ1bGwuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiMjI4MmM0ZTYtMzdkNi00ZjlmLTg5YTAtNTQyMmU4NDBiODY0In19", 
        headshot: "/pz2/images/animal_headshots/americanBullfrog_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65367be7/Frog_AmericanBull_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65367be7/Frog_AmericanBull_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/american-bullfrog", 
        wiki: "https://en.wikipedia.org/wiki/American_bullfrog", 
   
        class: "Amphibia", 
        order: "Anura", 
        family: "Ranidae", 
        genus: "Lithobates", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.wetlands, biomes.lakesRivers], 
        nativeRangeMap: "North America", 

        dominance: "None, though males may fight during mating season", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 0.2, 
        interbirthMonths: 12, 
        juvenileYears: 4, 
        adultYears: 4, 
        elderlyYears: 16, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        temperatureRange: {min: 23, max: 29}, 
        humidityRange: {min: 60, max: 80}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Green body with brown markings and pale underside"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Off-white body", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65367be7/Frog_AmericanBull_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 46 ---
    diamondbackTerrapin:{
        name: "Diamondback Terrapin", 
        latin: "Malaclemys terrapin", 
        image: "/pz2/images/animals/diamondbackTerrapin.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZDU1MjUzYTgvVHVydGxlX0RpYW1vbmRiYWNrVGVycmFwaW4uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiMjI4MmM0ZTYtMzdkNi00ZjlmLTg5YTAtNTQyMmU4NDBiODY0In19", 
        headshot: "/pz2/images/animal_headshots/diamondbackTerrapin_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d55253a8/Turtle_DiamondbackTerrapin_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d55253a8/Turtle_DiamondbackTerrapin_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/diamondback-terrapin", 
        wiki: "https://en.wikipedia.org/wiki/Diamondback_terrapin", 
   
        class: "Reptilia", 
        order: "Testudines", 
        family: "Emydidae", 
        genus: "Malaclemys", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.wetlands, biomes.mangrove, biomes.estuarine], 
        nativeRangeMap: "North America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 2, max: 4}, 
        preBirthMonths: 4.9, 
        interbirthMonths: 7, 
        juvenileYears: 7, 
        adultYears: 18, 
        elderlyYears: 40, 
        maturityAge: 7, 
        sterilityAge: "Death", 

        temperatureRange: {min: 21, max: 32}, 
        humidityRange: {min: 65, max: 80}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.bycatch, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown-black carapace, orange-brown plastron and grey-green skin with black spots"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#6 from 2026/07/28."
    }, 
    // --- # 47 ---
    indoPacificLeopardShark:{
        name: "Indo-Pacific Leopard Shark", 
        latin: "Stegostoma tigrinum", 
        image: "/pz2/images/animals/indoPacificLeopardShark.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOWQwYjkwMGYvU2hhcmtfSW5kb1BhY2lmaWNMZW9wYXJkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjIyODJjNGU2LTM3ZDYtNGY5Zi04OWEwLTU0MjJlODQwYjg2NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/indoPacificLeopardShark_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/indo-pacific-leopard-shark", 
        wiki: "https://en.wikipedia.org/wiki/Zebra_shark", 
   
        class: "Chondrichthyes", 
        order: "Orectolobiformes", 
        family: "Stegostomatidae", 
        genus: "Stegostoma", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 3500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.mangrove, biomes.estuarine, biomes.openSea, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and lagoons", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }, 
            solitaryFemale: {
                females: 1, 
                fertility: 15
            }
        }, 

        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.school, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 20, 
        maxMalesMixed: 20, 
        maxMalesBachelor: 20, 
        maxFemalesMixed: 20, 
        maxFemalesBachelor: 20, 

        offspringPerMating: {min: 2, max: 6}, 
        preBirthMonths: 6.5, 
        interbirthMonths: 6, 
        juvenileYears: 8, 
        adultYears: 11, 
        elderlyYears: 11, 
        maturityAge: 8, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 36, 
        deepWaterPerAddAdult: 18, 
        diveDepth: 2, 

        temperatureRange: {min: 24, max: 29}, 
        plantCoverage: {min: 0, max: 80}, 
        grassRange: null, 
        sandRange: {min: 20, max: 100}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 0, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Whole Fish", 
        foodGrade1Cost: 448, 
        foodGrade1CostJuv: 224, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 622, 
        foodGrade2CostJuv: 311, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.latticeBall, toyEnrichment.submarineBuoy, toyEnrichment.waterHoop], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.sharkandRayEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation, conservationTopics.bycatch], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Lattice Ball", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Rocks", 
                value: 15, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Rock", 
                value: 50, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Large Indo-Pacific Reef animals", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow skin with black dots"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Pale yellow skin with olive dots"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Brass yellow skin with black dots"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_headshot_Albino.png"
            }, 
            darkerVariation: {
                name: "Darker Variation", 
                description: "Dark morph: Brown marbled skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_headshot_Erythristic.png"
            }, 
            lighterVariation: {
                name: "Lighter Variation", 
                description: "Light morph: White skin with grey dots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9d0b900f/Shark_IndoPacificLeopard_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 
        neutralRelationships: ["Ocean Sunfish", "Red Lionfish"], 

        album: null, 

        notes: "Teased on 2026/07/23 with 'Guess the Animal' and revealed in the animal spotlight and its own special Zoopedia drop on 2026/07/30 (shortly after Zoopedia Bundle#6)."
    }, 

    // --- Zoopedia bundle#7 2026/08/04 --- 

    // --- # 48 ---
    tocoToucan:{
        name: "Toco Toucan", 
        latin: "Ramphastos toco", 
        image: "/pz2/images/animals/tocoToucan.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZWFmM2YzYmEvVG91Y2FuX1RvY28uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiMjI4MmM0ZTYtMzdkNi00ZjlmLTg5YTAtNTQyMmU4NDBiODY0In19", 
        headshot: "/pz2/images/animal_headshots/tocoToucan_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eaf3f3ba/Toucan_Toco_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eaf3f3ba/Toucan_Toco_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eaf3f3ba/Toucan_Toco_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/toco-toucan", 
        wiki: "https://en.wikipedia.org/wiki/Toco_toucan", 
   
        class: "Aves", 
        order: "Piciformes", 
        family: "Ramphastidae", 
        genus: "Ramphastos", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.grassland, biomes.tropical, biomes.wetlands], 
        nativeRangeMap: "South America", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 2
            }, 
            breedingPartners: {
                name: "Bonded Pair", 
                males: 1, 
                females: 1, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Social hierarchy through bill sparring", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 2, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 0.7, 
        interbirthMonths: 12, 
        juvenileYears: 4, 
        adultYears: 14, 
        elderlyYears: 7, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 50, 
        landPerAddAdult: 25, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 20, 
        flyablePerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 20, max: 60}, 
        grassRange: {min: 0, max: 40}, 
        sandRange: {min: 0, max: 5}, 
        soilRange: {min: 40, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 50}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Pellets", 
        foodGrade1Cost: 238, 
        foodGrade1CostJuv: 119, 
        foodGrade2: "+ Fruit and Vegetables", 
        foodGrade2Cost: 324, 
        foodGrade2CostJuv: 162, 

        feeders: [feeders.foodBowl, feeders.groundWaterFountain], 
        shelters: [shelters.cavityNestMedium, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedPerchFeeder, foodEnrichment.suspendedSpikeFeeder, foodEnrichment.suspendedVeggieFeeder], 
        toyEnrichment: [toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.sprinkler, toyEnrichment.suspendedPerch, toyEnrichment.suspendedRattle], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 12, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Fruit Bearing Tree", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Cavity Nest - Medium", 
                value: 3, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black plumage, white neck and tail, and orange beak"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Black plumage, white neck and tail, and yellow beak"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black plumage, white neck and tail, and dark orange beak"
            }
        }, 

        colourmorphs: {
            partLeucistic: {
                name: "Part Leucistic", 
                description: "Part Leucistic: Black-white mottled plumage, white neck and tail, and dark orange beak", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eaf3f3ba/Toucan_Toco_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Golden Lion Tamarin"], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on the official website news and Instagram the same day - the poster bird of the game, was part of Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 49 ---
    longEaredOwl:{
        name: "Long-Eared Owl", 
        latin: "Asio otus", 
        image: "/pz2/images/animals/longEaredOwl.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvN2I2Nzc0ZGQvT3dsX0xvbmdFYXJlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/longEaredOwl_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7b6774dd/Owl_LongEared_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7b6774dd/Owl_LongEared_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7b6774dd/Owl_LongEared_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/long-eared-owl", 
        wiki: "https://en.wikipedia.org/wiki/Long-eared_owl", 
   
        class: "Aves", 
        order: "Strigiformes", 
        family: "Strigidae", 
        genus: "Asio", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.africa, nativeRange.europe, nativeRange.asia, nativeRange.northAmerica], 
        biomes: [biomes.grassland, biomes.temperate, biomes.taiga, biomes.wetlands], 
        nativeRangeMap: "Northern hemisphere", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.closedCanopyForest, ecosystems.mixedLowlandForest], 
        speciesRoles: [speciesRoles.predators, speciesRoles.aerialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                fertility: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }, 
            breedingPartners: {
                name: "Mating Pair", 
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "Age-based hierarchy in communal non-breeding roosts", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 2, max: 4}, 
        preBirthMonths: 1.1, 
        interbirthMonths: 12, 
        juvenileYears: 1, 
        adultYears: 8, 
        elderlyYears: 4, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 250, 
        landPerAddAdult: 50, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        flyableArea: 50, 
        flyablePerAddAdult: 40, 

        temperatureRange: {min: -14, max: 36}, 
        plantCoverage: {min: 30, max: 100}, 
        grassRange: {min: 10, max: 80}, 
        sandRange: null, 
        sandCoarse: {min: 0, max: 5}, 
        soilRange: {min: 20, max: 90}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 40}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Rodents", 
        foodGrade1Cost: 264, 
        foodGrade1CostJuv: 132, 
        foodGrade2: "+ Meat Cuts", 
        foodGrade2Cost: 368, 
        foodGrade2CostJuv: 184, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.cupNestMedium, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.perchFeeder, foodEnrichment.skittleFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.rubberSnake, toyEnrichment.shreddingPerch, toyEnrichment.suspendedPerch], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.wildlifePoisoning, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Climbable", 
                value: 10, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Bamboo Feeder", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Tan marbled body, brown patterned wings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "White feathers, red eyes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/7b6774dd/Owl_LongEared_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 50 ---
    greyWolf:{
        name: "Grey Wolf", 
        latin: "Canis lupus", 
        image: "/pz2/images/animals/greyWolf.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOGJiM2QxMjMvV29sZl9HcmV5LmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/greyWolf_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/grey-wolf", 
        wiki: "https://en.wikipedia.org/wiki/Wolf", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Canidae", 
        genus: "Canis", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 4000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe, nativeRange.asia, nativeRange.northAmerica], 
        biomes: [biomes.desert, biomes.grassland, biomes.tropical, biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "Europe, Asia, North America", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.swedenReserve, 
        ecosystems: [ecosystems.openCanopyForest, ecosystems.mixedLowlandForest], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey, speciesRoles.smallPrey], 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Pack", 
                males: 2, 
                females: 2, 
                longevity: 15, 
                geneticDiversity: 20
            }, 
            breedingPartners: {
                name: "Bonded Pair", 
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Alpha male and alpha female", 
        socialGroup: socialGroup.pack, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 2, 
        groupMixedMax: 12, 
        maxMalesMixed: 12, 
        maxMalesBachelor: 12, 
        maxFemalesMixed: 12, 
        maxFemalesBachelor: 12, 

        offspringPerMating: {min: 1, max: 5}, 
        preBirthMonths: 2.3, 
        interbirthMonths: 10, 
        juvenileYears: 2, 
        adultYears: 5, 
        elderlyYears: 5, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 1162, 
        landPerAddAdult: 92, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: -18, max: 29}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: {min: 10, max: 50}, 
        sandRange: {min: 10, max: 50}, 
        soilRange: {min: 10, max: 50}, 
        rockRange: {min: 10, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 100}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 524, 
        foodGrade1CostJuv: 262, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 732, 
        foodGrade2CostJuv: 366, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.dogBall, foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.rotationLineFeeder], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.cardboardBox, toyEnrichment.chewToy, toyEnrichment.preyScentedSack, toyEnrichment.rubberDuck, toyEnrichment.smallBall, toyEnrichment.smallBubbleMachine, toyEnrichment.smallIceBall, toyEnrichment.tugRope], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.vocalAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Dog Ball", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Small Bubble Machine", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Leaf Litter", 
                value: 8, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 25, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Cream fur coat with grey/dark/black mottling"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Tan-brown fur coat with grey/dark/black mottling"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Grey-brown fur coat with grey/dark/black mottling"
            }
        }, 

        colourmorphs: {
            whiteMorph: {
                name: "White Morph", 
                description: "White fur coat with black mottling", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_headshot_Albino.png"
            }, 
            melanistic: {
                name: "Melanistic", 
                description: "Melanistic: Black fur coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_headshot_Erythristic.png"
            }, 
            darkerVariation: {
                name: "Darker Variation", 
                description: "Red-brown fur coat with black mottling", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8bb3d123/Wolf_Grey_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed on 2026/06/06 during Wholesome Direct, was part of Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 51 ---
    meerkat:{
        name: "Meerkat", 
        latin: "Suricata suricatta", 
        image: "/pz2/images/animals/meerkat.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZTAxYjQzYzkvTWVlcmthdC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/meerkat_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e01b43c9/Meerkat_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e01b43c9/Meerkat_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e01b43c9/Meerkat_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/meerkat", 
        wiki: "https://en.wikipedia.org/wiki/Meerkat", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Herpestidae", 
        genus: "Suricata", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.savannah], 
        speciesRoles: [speciesRoles.soilRooters, speciesRoles.smallPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Family Group", 
                males: 4, 
                females: 4
            }, 
            breedingPartners: {
                name: "Mating Pair", 
                males: 1, 
                females: 1, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Alpha female in matriarchal society", 
        socialGroup: socialGroup.mob, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polyandrous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 2, 
        groupMixedMax: 30, 
        maxMalesMixed: 20, 
        maxMalesBachelor: 12, 
        maxFemalesMixed: 20, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 2.2, 
        interbirthMonths: 10, 
        juvenileYears: 3, 
        adultYears: 8, 
        elderlyYears: 9, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1.25, 
        landArea: 180, 
        landPerAddAdult: 14, 
        shelterArea: 2, 
        shelterPerAddAdult: 2, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 35}, 
        grassRange: null, 
        grassShort: {min: 0, max: 30}, 
        sandRange: {min: 30, max: 70}, 
        soilRange: {min: 20, max: 70}, 
        rockRange: {min: 0, max: 30}, 
        waterloggedRange: {min: 0, max: 5}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Ground Meat", 
        foodGrade1Cost: 176, 
        foodGrade1CostJuv: 88, 
        foodGrade2: "+ Mealworms", 
        foodGrade2Cost: 240, 
        foodGrade2CostJuv: 120, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.animalBurrowSmall, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.skittleFeeder, foodEnrichment.termiteMound], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.rattle, toyEnrichment.tennisBall, toyEnrichment.treasureBox, toyEnrichment.tunnel], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.infectiousDisease], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.glanders, diseases.listeriosis, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: true, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Shrub", 
                value: 6, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Tunnel", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Small Rocky Cover", 
                value: 12, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Animal Burrow - Small", 
                value: 4, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Beige fur with dark banding on back"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Pale brown fur with dark banding on back"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Red brown fur with dark banding on back"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White fur with dark banding on back", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e01b43c9/Meerkat_headshot_Albino.png"
            }, 
            albino: {
                name: "Albino", 
                description: "Albino: White fur and pink skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e01b43c9/Meerkat_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Aardvark", ""], 

        album: null, 

        notes: "Teased on 2026/07/30 with 'Guess the Animal' and revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 52 ---
    capeBuffalo:{
        name: "Cape Buffalo", 
        latin: "Syncerus caffer caffer", 
        image: "/pz2/images/animals/capeBuffalo.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYzgyYjc5NWYvQnVmZmFsb19DYXBlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/capeBuffalo_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c82b795f/Buffalo_Cape_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c82b795f/Buffalo_Cape_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c82b795f/Buffalo_Cape_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/cape-buffalo", 
        wiki: "https://en.wikipedia.org/wiki/African_buffalo", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Syncerus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.nearThreatened, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.wetlands], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.denseForest], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.largePrey, speciesRoles.lowBrowsers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 4
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 3
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Dominant male bull, Female herds with age based dominance", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 15, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 5, 
        maxFemalesMixed: 14, 
        maxFemalesBachelor: 15, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 11.5, 
        interbirthMonths: 12, 
        juvenileYears: 4, 
        adultYears: 12, 
        elderlyYears: 16, 
        maturityAge: 4, 
        sterilityAge: 16, 

        barrierStrength: 3, 
        barrierHeight: 1.25, 
        landArea: 420, 
        landPerAddAdult: 90, 
        shelterArea: 15, 
        shelterPerAddAdult: 15, 
        waterArea: 20, 
        waterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 50}, 
        grassRange: {min: 30, max: 100}, 
        grassShort: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 30}, 
        soilRange: {min: 10, max: 40}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 290, 
        foodGrade1CostJuv: 145, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 394, 
        foodGrade2CostJuv: 197, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.skittle], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.infectiousDisease, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Sand", 
                value: 40, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Waterlogged", 
                value: 25, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown-black coat"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey-black coat"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black coat"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White mottled coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c82b795f/Buffalo_Cape_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: ["", "Red Deer", ""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 53 ---
    thomsonsGazelle:{
        name: "Thomson's Gazelle", 
        latin: "Eudorcas thomsonii", 
        image: "/pz2/images/animals/thomsonsGazelle.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNGYwZTI4YjAvR2F6ZWxsZV9UaG9tc29ucy5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/thomsonsGazelle_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f0e28b0/Gazelle_Thomsons_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f0e28b0/Gazelle_Thomsons_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f0e28b0/Gazelle_Thomsons_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/thomson-s-gazelle", 
        wiki: "https://en.wikipedia.org/wiki/Thomson%27s_gazelle", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Eudorcas", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.grassland], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Herd", 
                males: 3, 
                females: 6
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 3
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Territorial bulls", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 3, 
        groupMixedMax: 36, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 36, 
        maxFemalesMixed: 35, 
        maxFemalesBachelor: 36, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 6, 
        interbirthMonths: 6, 
        juvenileYears: 2, 
        adultYears: 7, 
        elderlyYears: 11, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 425, 
        landPerAddAdult: 55, 
        shelterArea: 11, 
        shelterPerAddAdult: 11, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 40}, 
        grassRange: {min: 30, max: 100}, 
        grassShort: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 0, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 164, 
        foodGrade1CostJuv: 82, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 220, 
        foodGrade2CostJuv: 110, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederSmall, foodEnrichment.dogBall, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder, foodEnrichment.veggieJellyCake], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.foodScarcity, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Water Surface Area", 
                value: 25, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Shrub", 
                value: 8, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Grass", 
                value: 10, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standardLight: {
                name: "Standard", 
                description: "Tan coat with dark stripe and white belly"
            }, 
            standard: {
                name: "Standard", 
                description: "Red-brown coat with dark stripe and white belly"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown coat with dark stripe and white belly"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f0e28b0/Gazelle_Thomsons_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 54 ---
    dolphinfish:{
        name: "Dolphinfish", 
        latin: "Coryphaena hippurus", 
        image: "/pz2/images/animals/dolphinfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjE3NDgzY2MvRG9scGhpbmZpc2guanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/dolphinfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/617483cc/Dolphinfish_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/617483cc/Dolphinfish_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/617483cc/Dolphinfish_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/dolphinfish", 
        wiki: "https://en.wikipedia.org/wiki/Mahi-mahi", 
   
        class: "Actinopterygii", 
        order: "Carangiformes", 
        family: "Coryphaenidae", 
        genus: "Coryphaena", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.atlanticOcean, nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea], 
        nativeRangeMap: "Atlantic Ocean, Indian Ocean, Pacific Ocean", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 2, 
                longevity: 20, 
                immunity: 15, 
                geneticDiversity: 25
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                fertility: 15
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 15
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 15, 
                fertility: 20, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 
        maxMalesMixed: 3, 
        maxMalesBachelor: 4, 
        maxFemalesMixed: 3, 
        maxFemalesBachelor: 4, 

        offspringPerMating: {min: 1, max: 5}, 
        preBirthMonths: 0, 
        interbirthMonths: 6, 
        juvenileYears: 1, 
        adultYears: 1, 
        elderlyYears: 3, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        deepWaterArea: 400, 
        deepWaterPerAddAdult: 50, 
        diveDepth: 2, 

        temperatureRange: {min: 24, max: 28}, 
        plantCoverage: {min: 0, max: 80}, 
        grassRange: null, 
        sandRange: {min: 30, max: 100}, 
        soilRange: {min: 0, max: 70}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Fish Pellets", 
        foodGrade1Cost: 197, 
        foodGrade1CostJuv: 98.5, 
        foodGrade2: "+ Small Whole Fish", 
        foodGrade2Cost: 275, 
        foodGrade2CostJuv: 137.5, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation, conservationTopics.bycatch], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Deep Water Surface Area", 
                value: 300, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Coarse Sand", 
                value: 90, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Global Pelagic Shoals Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Green striped back and yellow belly with blue mottling"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: ["Pacific Bluefin Tuna"], 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 55 ---
    indoPacificSergeant:{
        name: "Indo-Pacific Sergeant", 
        latin: "Abudefduf vaigiensis", 
        image: "/pz2/images/animals/indoPacificSergeant.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMzc4ZjQ3MGYvU2VyZ2VhbnRfSW5kb1BhY2lmaWMuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/indoPacificSergeant_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/378f470f/Sergeant_IndoPacific_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/378f470f/Sergeant_IndoPacific_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/378f470f/Sergeant_IndoPacific_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/indo-pacific-sergeant", 
        wiki: "https://en.wikipedia.org/wiki/Indo-Pacific_sergeant", 
   
        class: "Actinopterygii", 
        order: "Blenniiformes", 
        family: "Pomacentridae", 
        genus: "Abudefduf", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea, biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 10}, 
        collectiveAquarium: {min: 40, max: 60}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.2, 
        interbirthMonths: 3, 
        juvenileYears: 1, 
        adultYears: 4, 
        elderlyYears: 7, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 24, max: 28}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 180, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 247, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.overexploitation], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow-black vertical banding with silver underside"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 56 ---
    sriLankanRose:{
        name: "Sri Lankan Rose", 
        latin: "Pachliopta jophon", 
        image: "/pz2/images/animals/sriLankanRose.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYTQyOWM3ODIvQnV0dGVyZmx5X01hbGFiYXJSb3NlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/sriLankanRose_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a429c782/Butterfly_MalabarRose_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/a429c782/Butterfly_MalabarRose_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sri-lankan-rose", 
        wiki: "https://en.wikipedia.org/wiki/Pachliopta_jophon", 
   
        class: "Insecta", 
        order: "Lepidoptera", 
        family: "Papilionidae", 
        genus: "Pachliopta", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.avian, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitWalkthrough], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Asia", 

        dominance: "None", 
        socialGroup: socialGroup.swarm, 
        collectiveExhibit: {min: 1, max: 15}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 11, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 1, 
        maturityAge: 0.1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 21, max: 35}, 
        humidityRange: {min: 40, max: 60}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.nectarivoreDiet, 
        conservationThreats: [conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "White wings with black rim and veins, red spots on hindwing, red and black body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Cloudless Sulphur", "European Peacock", "Menelaus Blue Morpho", "", "Old World Swallowtail"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 
    // --- # 57 ---
    giantSlipperyFrog:{
        name: "Giant Slippery Frog", 
        latin: "Conraua goliath", 
        image: "/pz2/images/animals/giantSlipperyFrog.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOTU2YTM3NDUvRnJvZ19Hb2xpYXRoLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/giantSlipperyFrog_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/956a3745/Frog_Goliath_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/956a3745/Frog_Goliath_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/giant-slippery-frog", 
        wiki: "https://en.wikipedia.org/wiki/Goliath_frog", 
   
        class: "Amphibia", 
        order: "Anura", 
        family: "Conrauidae", 
        genus: "Conraua", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Africa", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 3, 
        interbirthMonths: 9, 
        juvenileYears: 1, 
        adultYears: 14, 
        elderlyYears: 21, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 26, max: 32}, 
        humidityRange: {min: 74, max: 86}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.amphibianExtinctionCrisis], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Dark olive body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#7 from 2026/08/04."
    }, 

    // --- Zoopedia bundle#8 2026/08/11 --- 

    // --- # 58 ---
    whiteTailedSeaEagle:{
        name: "White-Tailed Sea-Eagle", 
        latin: "Haliaeetus albicilla", 
        image: "/pz2/images/animals/whiteTailedSeaEagle.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZWU1M2UyMTAvRWFnbGVfV2hpdGVUYWlsZWRTZWEuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/whiteTailedSeaEagle_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ee53e210/Eagle_WhiteTailedSea_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ee53e210/Eagle_WhiteTailedSea_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/ee53e210/Eagle_WhiteTailedSea_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/white-tailed-sea-eagle", 
        wiki: "https://en.wikipedia.org/wiki/White-tailed_eagle", 
   
        class: "Aves", 
        order: "Accipitriformes", 
        family: "Accipitridae", 
        genus: "Haliaeetus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 6000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga, biomes.tundra, biomes.wetlands], 
        nativeRangeMap: "Temperate and boreal Eurasia", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.swedenReserve, 
        ecosystems: [ecosystems.lakeTemperate, ecosystems.lakeTaiga, ecosystems.lakeLoch], 
        speciesRoles: [speciesRoles.predators, speciesRoles.scavengers, speciesRoles.aerialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 30, 
                immunity: 20, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 1.3, 
        interbirthMonths: 12, 
        juvenileYears: 5, 
        adultYears: 23, 
        elderlyYears: 12, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 400, 
        landPerAddAdult: 200, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 50, 
        flyablePerAddAdult: 50, 

        temperatureRange: {min: -20, max: 28}, 
        plantCoverage: {min: 20, max: 50}, 
        grassRange: {min: 0, max: 30}, 
        sandRange: {min: 20, max: 100}, 
        soilRange: {min: 20, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 10, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Whole Fish", 
        foodGrade1Cost: 866, 
        foodGrade1CostJuv: 433, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 1230, 
        foodGrade2CostJuv: 615, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.cupNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.perchFeeder, foodEnrichment.ribbedFeeder], 
        toyEnrichment: [toyEnrichment.mirrorMobile, toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.rubberSnake, toyEnrichment.shreddingPerch], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.wildlifePoisoning, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.speciesReintroduction], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 10, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Cup Nest - Large", 
                value: 3, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown and white mottled body, dark brown flight feathers, white tail and head"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed on the official website news, was part of Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 59 ---
    greatHornbill:{
        name: "Great Hornbill", 
        latin: "Buceros bicornis", 
        image: "/pz2/images/animals/greatHornbill.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZmMwYzg0NDYvSG9ybmJpbGxfR3JlYXQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/greatHornbill_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fc0c8446/Hornbill_Great_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fc0c8446/Hornbill_Great_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/fc0c8446/Hornbill_Great_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/great-hornbill", 
        wiki: "https://en.wikipedia.org/wiki/Great_hornbill", 
   
        class: "Aves", 
        order: "Bucerotiformes", 
        family: "Bucerotidae", 
        genus: "Buceros", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 4000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves: [wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.lowlandRainforest, ecosystems.montaneRainforest], 
        speciesRoles: [speciesRoles.aerialSeedDispersers, speciesRoles.aerialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }, 
            breedingPartners: {
                name: "Bonded Pair", 
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 2, 
        groupMixedMax: 10, 
        maxMalesMixed: 5, 
        maxMalesBachelor: 2, 
        maxFemalesMixed: 5, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 1.3, 
        interbirthMonths: 12, 
        juvenileYears: 5, 
        adultYears: 27, 
        elderlyYears: 28, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 80, 
        landPerAddAdult: 40, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        flyableArea: 50, 
        flyablePerAddAdult: 20, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 40, max: 100}, 
        grassRange: {min: 0, max: 40}, 
        sandRange: {min: 0, max: 5}, 
        soilRange: {min: 40, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Pellets", 
        foodGrade1Cost: 494, 
        foodGrade1CostJuv: 247, 
        foodGrade2: "+ Fruit and Vegetables", 
        foodGrade2Cost: 681, 
        foodGrade2CostJuv: 340.5, 

        feeders: [feeders.foodBowl, feeders.groundWaterFountain], 
        shelters: [shelters.cavityNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedPerchFeeder, foodEnrichment.suspendedVeggieFeeder], 
        toyEnrichment: [toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.sprinkler, toyEnrichment.suspendedPerch, toyEnrichment.suspendedRattle], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 6, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Fruit Bearing Tree", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Mirror Mobile", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black and white feathers, yellow markings and beak, red eyes (male) / white eyes (female)"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Black and white feathers, pale yellow markings and beak, red eyes (male) / white eyes (female)"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black and white feathers, apricot markings and beak, red eyes (male) / white eyes (female)"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "", "", "Malayan Tapir", "", "", "Sumatran Orangutan", ""], 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07 and confirmed on the official website news, was part of Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 60 ---
    spottedHyena:{
        name: "Spotted Hyena", 
        latin: "Crocuta crocuta", 
        image: "/pz2/images/animals/spottedHyena.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOWNlNTgxNGIvSHllbmFfU3BvdHRlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/spottedHyena_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce5814b/Hyena_Spotted_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce5814b/Hyena_Spotted_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce5814b/Hyena_Spotted_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/spotted-hyena", 
        wiki: "https://en.wikipedia.org/wiki/Spotted_hyena", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Hyaenidae", 
        genus: "Crocuta", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.sandyPlain, ecosystems.riverine], 
        speciesRoles: [speciesRoles.scavengers, speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 2, 
                fertility: 15, 
                geneticDiversity: 20
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 3, 
                longevity: 15, 
                immunity: 20
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Matriarchal, nepotistic", 
        socialGroup: socialGroup.pack, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 2, 
        groupMixedMax: 3, 
        maxMalesMixed: 2, 
        maxMalesBachelor: 3, 
        maxFemalesMixed: 2, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 3.6, 
        interbirthMonths: 11, 
        juvenileYears: 3, 
        adultYears: 9, 
        elderlyYears: 8, 
        maturityAge: 3, 
        sterilityAge: 12, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 940, 
        landPerAddAdult: 180, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 10, max: 40}, 
        grassRange: {min: 20, max: 80}, 
        sandRange: {min: 0, max: 50}, 
        soilRange: {min: 10, max: 50}, 
        rockRange: {min: 0, max: 50}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 328, 
        foodGrade1CostJuv: 164, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 457, 
        foodGrade2CostJuv: 228.5, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.dogBall, foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.rotationLineFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.chewToy, toyEnrichment.preyScentedSack, toyEnrichment.rubberDuck, toyEnrichment.smallBall, toyEnrichment.smallBubbleMachine, toyEnrichment.smallIceBall, toyEnrichment.tugRope], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.vocalAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.traditionalMedicine, conservationTopics.wildlifePoisoning, conservationTopics.humanWildlifeConflict, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Light Soil", 
                value: 40, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Piñata Zebra", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 25, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Golden fur with brown spots"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Sandy fur with brown spots"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Grey fur with brown spots"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Reddish coat with faint brown spots", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/9ce5814b/Hyena_Spotted_headshot_Leucistic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased on 2026/08/06 with 'Guess the Animal' and revealed via Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 61 ---
    eurasianLynx:{
        name: "Eurasian Lynx", 
        latin: "Lynx lynx", 
        image: "/pz2/images/animals/eurasianLynx.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYmQ0ZjZiMDUvTHlueF9FdXJhc2lhbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/eurasianLynx_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bd4f6b05/Lynx_Eurasian_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bd4f6b05/Lynx_Eurasian_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bd4f6b05/Lynx_Eurasian_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/eurasian-lynx", 
        wiki: "https://en.wikipedia.org/wiki/Eurasian_lynx", 
   
        class: "Mammalia", 
        order: "Carnivora", 
        family: "Felidae", 
        genus: "Lynx", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 4500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "Europe and Asia", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.montaneForest, ecosystems.montaneForestBoreal, ecosystems.mixedLowlandForest], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: [speciesRoles.mediumPrey], 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                immunity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 3, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 2, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 2.3, 
        interbirthMonths: 22, 
        juvenileYears: 3, 
        adultYears: 11, 
        elderlyYears: 10, 
        maturityAge: 3, 
        sterilityAge: 14, 

        barrierStrength: 2, 
        barrierHeight: 3, 
        landArea: 615, 
        landPerAddAdult: 165, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        climbableArea: 20, 
        climbablePerAddAdult: 5, 

        temperatureRange: {min: -25, max: 28}, 
        plantCoverage: {min: 35, max: 100}, 
        grassRange: {min: 30, max: 80}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 0, max: 40}, 
        rockRange: {min: 20, max: 60}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 602, 
        foodGrade1CostJuv: 301, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 844, 
        foodGrade2CostJuv: 422, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.frozenBloodPumpkin, foodEnrichment.pinataPronghorn, foodEnrichment.pinataZebra, foodEnrichment.rotationLineFeeder], 
        toyEnrichment: [toyEnrichment.preyScentedSack, toyEnrichment.rubberDuck, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.scratchingPost, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.foodScarcity, conservationTopics.humanWildlifeConflict, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.forestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.canineDistemperVirus, diseases.cowpoxVirus, diseases.fip, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tularemia], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Trees", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Climbing Area", 
                value: 45, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Rotation Line Feeder", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Red golden fur, black markings, tail tip and ear tufts"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Pale golden fur, black markings, tail tip and ear tufts"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark golden fur, black markings, tail tip and ear tufts"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Pale tan (sandy/dirty white) fur with faint markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bd4f6b05/Lynx_Eurasian_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 62 ---
    yellowTang:{
        name: "Yellow Tang", 
        latin: "Zebrasoma flavescens", 
        image: "/pz2/images/animals/yellowTang.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYWE5MzdiOWYvVGFuZ19ZZWxsb3cuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/yellowTang_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/aa937b9f/Tang_Yellow_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/aa937b9f/Tang_Yellow_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/aa937b9f/Tang_Yellow_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/yellow-tang", 
        wiki: "https://en.wikipedia.org/wiki/Yellow_tang", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Acanthuridae", 
        genus: "Zebrasoma", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and lagoons", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Dominant individuals occupy prime feeding areas", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 15}, 
        collectiveAquarium: {min: 40, max: 60}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.1, 
        interbirthMonths: 3, 
        juvenileYears: 1, 
        adultYears: 28, 
        elderlyYears: 20, 
        maturityAge: 1.5, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 24, max: 28}, 
        plantCoverage: {min: 20, max: 80}, 

        foodGrade1: "Algae Pellets", 
        foodGrade1Cost: 117, 
        foodGrade2: "+ Blanched Vegetables", 
        foodGrade2Cost: 158, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", ""], 

        album: null, 

        notes: "Revealed in the PZ2 trailer on 2026/05/28 and confirmed on Instagram on 2026/06/11, was part of Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 63 ---
    oldWorldSwallowtail:{
        name: "Old World Swallowtail", 
        latin: "Papilio machaon", 
        image: "/pz2/images/animals/oldWorldSwallowtail.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZTE2ZTkyYmUvQnV0dGVyZmx5X09sZFdvcmxkU3dhbGxvd3RhaWwuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/oldWorldSwallowtail_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e16e92be/Butterfly_OldWorldSwallowtail_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/e16e92be/Butterfly_OldWorldSwallowtail_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/old-world-swallowtail", 
        wiki: "https://en.wikipedia.org/wiki/Papilio_machaon", 
   
        class: "Insecta", 
        order: "Lepidoptera", 
        family: "Papilionidae", 
        genus: "Papilio", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.avian, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitWalkthrough], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.europe, nativeRange.asia, nativeRange.northAmerica], 
        biomes: [biomes.grassland, biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "Europe, Asia, North America", 

        dominance: "None", 
        socialGroup: socialGroup.swarm, 
        collectiveExhibit: {min: 1, max: 15}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 11, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 1, 
        maturityAge: 0.1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 18, max: 24}, 
        humidityRange: {min: 40, max: 60}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.nectarivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.foodScarcity, conservationTopics.beePopulationDecline], 
        ambience: conservationTopics.grasslandEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Pale yellow wings with black markings, blue border occelli and red eyespots on hindwings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Cloudless Sulphur", "European Peacock", "Menelaus Blue Morpho", "", "Sri Lankan Rose"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 64 ---
    westernDiamondbackRattlesnake:{
        name: "Western Diamondback Rattlesnake", 
        latin: "Crotalus atrox", 
        image: "/pz2/images/animals/westernDiamondbackRattlesnake.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZGI2ZTE0NDYvVmlwZXJfV2VzdGVybkRpYW1vbmRiYWNrLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjEyODAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/westernDiamondbackRattlesnake_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/db6e1446/Viper_WesternDiamondback_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/db6e1446/Viper_WesternDiamondback_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/western-diamondback-rattlesnake", 
        wiki: "https://en.wikipedia.org/wiki/Western_diamondback_rattlesnake", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Viperidae", 
        genus: "Crotalus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.xericShallow, exhibitTerrain.xericDeep], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.desert, biomes.grassland, biomes.temperate], 
        nativeRangeMap: "North and Central America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 6.5, 
        interbirthMonths: 6, 
        juvenileYears: 3, 
        adultYears: 12, 
        elderlyYears: 26, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        temperatureRange: {min: 24, max: 30}, 
        humidityRange: {min: 40, max: 60}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss], 
        ambience: conservationTopics.desertEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Tan scaled body with dark diamond markings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "White scaled body with yellow diamond markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/db6e1446/Viper_WesternDiamondback_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#8 from 2026/08/11."
    }, 
    // --- # 65 ---
    shoebill:{
        name: "Shoebill", 
        latin: "Balaeniceps rex", 
        image: "/pz2/images/animals/shoebill.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMmIwZDdlMjgvU2hvZWJpbGwuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/shoebill_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2b0d7e28/Shoebill_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2b0d7e28/Shoebill_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2b0d7e28/Shoebill_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/shoebill", 
        wiki: "https://en.wikipedia.org/wiki/Shoebill", 
   
        class: "Aves", 
        order: "Pelecaniformes", 
        family: "Balaenicipitidae", 
        genus: "Balaeniceps", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 5000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.wetlands], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.swamp], 
        speciesRoles: [speciesRoles.predators], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                fertility: 30, 
                immunity: 20
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                immunity: 30
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 30, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 1.1, 
        interbirthMonths: 12, 
        juvenileYears: 4, 
        adultYears: 19, 
        elderlyYears: 14, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 200, 
        landPerAddAdult: 200, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        flyableArea: 50, 
        flyablePerAddAdult: 15, 

        temperatureRange: {min: 0, max: 0}, 
        plantCoverage: {min: 20, max: 60}, 
        grassRange: {min: 20, max: 80}, 
        sandRange: {min: 0, max: 80}, 
        soilRange: {min: 20, max: 80}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 20, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Whole Fish", 
        foodGrade1Cost: 714, 
        foodGrade1CostJuv: 357, 
        foodGrade2: "+ Amphibians", 
        foodGrade2Cost: 1012, 
        foodGrade2CostJuv: 506, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.waterPlatformNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.dogBall, foodEnrichment.foragePool], 
        toyEnrichment: [toyEnrichment.mirrorMobile, toyEnrichment.plantPot, toyEnrichment.platformFloats, toyEnrichment.rubberChicken, toyEnrichment.rubberSnake, toyEnrichment.smallBall], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Reed", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 50, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Block of Frozen Fish", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey feathers"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light grey feathers"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark grey feathers"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: [""], 

        album: null, 

        notes: "Revealed in the animal spotlight and its own special Zoopedia drop on 2026/08/13 (shortly after Zoopedia Bundle#8)."
    }, 

    // --- Zoopedia bundle#9 2026/08/18 --- 

    // // --- # 66 ---
    malayanTapir:{
        name: "Malayan Tapir", 
        latin: "Tapirus indicus", 
        image: "/pz2/images/animals/malayanTapir.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMzAzMmQyNmEvVGFwaXJfTWFsYXlhbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/malayanTapir_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3032d26a/Tapir_Malayan_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3032d26a/Tapir_Malayan_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3032d26a/Tapir_Malayan_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/malayan-tapir", 
        wiki: "https://en.wikipedia.org/wiki/Malayan_tapir", 
   
        class: "Mammalia", 
        order: "Perissodactyla", 
        family: "Tapiridae", 
        genus: "Tapirus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical, biomes.wetlands], 
        nativeRangeMap: "Asia", 
        wildlifeReserves: [wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.lowlandRainforest], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 20, 
                immunity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                fertility: 15
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 13.1, 
        interbirthMonths: 11, 
        juvenileYears: 3, 
        adultYears: 20, 
        elderlyYears: 13, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 430, 
        landPerAddAdult: 56, 
        shelterArea: 12, 
        shelterPerAddAdult: 12, 
        waterArea: 37, 
        waterPerAddAdult: 19, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: {min: 20, max: 50}, 
        sandRange: {min: 0, max: 10}, 
        soilRange: {min: 30, max: 80}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 323, 
        foodGrade1CostJuv: 161.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 449, 
        foodGrade2CostJuv: 224.5, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederSmall, foodEnrichment.fruitSpikeTree, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder], 
        toyEnrichment: [toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubberChicken, toyEnrichment.rubbingPillar, toyEnrichment.smallBall, toyEnrichment.smallIceBall, toyEnrichment.sprinkler], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Hanging Grazer Feeder", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Aquatic", 
                value: 10, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 100, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Ashy black coat with white blanket"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Grey coat with white blanket"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black coat with white blanket"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3032d26a/Tapir_Malayan_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Great Hornbill", "", "", "", "", "Sumatran Orangutan", ""], 

        album: null, 

        notes: "Revealed and confirmed on 2026/08/06 in the feature focus, was part of Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 67 ---
    mountainHare:{
        name: "Mountain Hare", 
        latin: "Lepus timidus", 
        image: "/pz2/images/animals/mountainHare.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYjRiMDdhM2IvSGFyZV9Nb3VudGFpbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/mountainHare_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b4b07a3b/Hare_Mountain_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b4b07a3b/Hare_Mountain_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b4b07a3b/Hare_Mountain_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/mountain-hare", 
        wiki: "https://en.wikipedia.org/wiki/Mountain_hare", 
   
        class: "Mammalia", 
        order: "Lagomorpha", 
        family: "Leporidae", 
        genus: "Lepus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "Europe, Asia", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.moorland, ecosystems.moorland], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.smallPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 2, 
                females: 2, 
                fertility: 15, 
                geneticDiversity: 20
            }, 
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Females dominant", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 
        maxMalesMixed: 4, 
        maxMalesBachelor: 5, 
        maxFemalesMixed: 4, 
        maxFemalesBachelor: 5, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 1.6, 
        interbirthMonths: 10, 
        juvenileYears: 1, 
        adultYears: 3, 
        elderlyYears: 6, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1.25, 
        landArea: 200, 
        landPerAddAdult: 90, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 

        temperatureRange: {min: -30, max: 25}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: {min: 30, max: 100}, 
        grassShort: {min: 25, max: 100}, 
        sandRange: {min: 10, max: 30}, 
        soilRange: {min: 0, max: 40}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 116, 
        foodGrade1CostJuv: 58, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 158, 
        foodGrade2CostJuv: 79, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedVeggieFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.rattle, toyEnrichment.smallBall, toyEnrichment.smallIceBall, toyEnrichment.tunnel], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.jumpingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.foodScarcity, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.mountainEcosystemAmbience, 
        diseases: [diseases.europeanBrownHareSyndromeVirus, diseases.nematodiasis, diseases.rabbitHaemorrhagicDiseaseVirus, diseases.staphylococcusInfection, diseases.toxoplasmosis], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Bushes", 
                value: 3, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Heavy Soil", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Tree Litter", 
                value: 10, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown-grey fur, pale legs"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased on 2026/08/06 at the end of the feature focus and confirmed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 68 ---
    westernLowlandGorilla:{
        name: "Western Lowland Gorilla", 
        latin: "Gorilla gorilla gorilla", 
        image: "/pz2/images/animals/westernLowlandGorilla.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNzgwZjVlMzYvR29yaWxsYV9XZXN0ZXJuTG93bGFuZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/westernLowlandGorilla_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/780f5e36/Gorilla_WesternLowland_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/780f5e36/Gorilla_WesternLowland_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/780f5e36/Gorilla_WesternLowland_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/western-lowland-gorilla", 
        wiki: "https://en.wikipedia.org/wiki/Western_lowland_gorilla", 
   
        class: "Mammalia", 
        order: "Primates", 
        family: "Hominidae", 
        genus: "Gorilla", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 9000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.tropical, biomes.wetlands], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Family Group", 
                males: 1, 
                females: 3, 
                longevity: 30, 
                fertility: 40, 
                immunity: 25, 
                geneticDiversity: 35
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 25, 
                immunity: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "1 alpha male per group", 
        socialGroup: socialGroup.troop, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 3, 
        groupMixedMax: 6, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 6, 
        maxFemalesMixed: 5, 
        maxFemalesBachelor: 6, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 9, 
        interbirthMonths: 60, 
        juvenileYears: 10, 
        adultYears: 34, 
        elderlyYears: 16, 
        maturityAge: 10, 
        sterilityAge: 44, 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 1160, 
        landPerAddAdult: 80, 
        shelterArea: 15, 
        shelterPerAddAdult: 15, 
        climbableArea: 40, 
        climbablePerAddAdult: 20, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: null, 
        grassShort: {min: 20, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 1328, 
        foodGrade1CostJuv: 664, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 1894, 
        foodGrade2CostJuv: 947, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.blockofFrozenFruit, foodEnrichment.fixedRollerFeederLarge, foodEnrichment.forageBox, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.toolPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.bobbin, toyEnrichment.bobbinDrum, toyEnrichment.curioBall, toyEnrichment.mirrorMobile, toyEnrichment.musicalKeyboard, toyEnrichment.rubberDuck, toyEnrichment.smallBall, toyEnrichment.smallIceBall, toyEnrichment.tyre], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.strongAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.habitatLoss, conservationTopics.infectiousDisease, diseases.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Rocks", 
                value: 6, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 5, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standardMale: {
                name: "Standard", 
                description: "Male: Black body with silver back, dark brown head"
            }, 
            standardMaleLight: {
                name: "Standard", 
                description: "Male: Black body with silver back, brown head"
            }, 
            standardMaleDark: {
                name: "Standard", 
                description: "Male: Black body with silver back"
            }, 
            standardFemale: {
                name: "Standard", 
                description: "Female: Black body and dark brown head"
            }, 
            standardFemaleLight: {
                name: "Standard", 
                description: "Female: Grey-black body"
            }, 
            standardFemaleDark: {
                name: "Standard", 
                description: "Female: Black body"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White hairs and pink skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/780f5e36/Gorilla_WesternLowland_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Western Chimpanzee"], 

        album: null, 

        notes: "Teased with an animal sign in the Zoo Tour Gameplay on 2026/06/24 and confirmed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 69 ---
    galapagosGiantTortoise:{
        name: "Galapagos Giant Tortoise", 
        latin: "Chelonoidis nigra", 
        image: "/pz2/images/animals/galapagosGiantTortoise.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZDk5MzY0MmEvVG9ydG9pc2VfR2FsYXBhZ29zR2lhbnQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/galapagosGiantTortoise_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d993642a/Tortoise_GalapagosGiant_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d993642a/Tortoise_GalapagosGiant_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d993642a/Tortoise_GalapagosGiant_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/gal%C3%A1pagos-giant-tortoise", 
        wiki: "https://en.wikipedia.org/wiki/Gal%C3%A1pagos_tortoise", 
   
        class: "Reptilia", 
        order: "Testudines", 
        family: "Testudinidae", 
        genus: "Chelonoidis", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "South America", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 4
            }, 
            solitaryMale: {
                males: 1
            }, 
            solitaryFemale: {
                females: 1
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Largest males", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 2, 
        maxFemalesMixed: 3, 
        maxFemalesBachelor: 4, 

        offspringPerMating: {min: 2, max: 6}, 
        preBirthMonths: 8, 
        interbirthMonths: 22, 
        juvenileYears: 25, 
        adultYears: 67, 
        elderlyYears: 78, 
        maturityAge: 25, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1, 
        landArea: 230, 
        landPerAddAdult: 5, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 0, max: 50}, 
        grassRange: null, 
        grassShort: {min: 20, max: 80}, 
        sandRange: {min: 20, max: 80}, 
        soilRange: {min: 0, max: 30}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 30}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 296, 
        foodGrade1CostJuv: 148, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 404, 
        foodGrade2CostJuv: 202, 

        feeders: [feeders.foodTrough, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.blockofFrozenFruit, foodEnrichment.dogBall, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedVeggieFeeder], 
        toyEnrichment: [toyEnrichment.herbScentMarker, toyEnrichment.smallBall, toyEnrichment.smallBubbleMachine, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation, conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.avianTuberculosis, diseases.campylobacteriosis, diseases.mycoplasmosis, diseases.nematodiasis, diseases.salmonellosis, diseases.testudinidHerpesvirus, diseases.ulcerativeDermatitis, diseases.ulcerativeStomatitis], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Shrub", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Waterlogged", 
                value: 10, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Grass", 
                value: 10, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 5, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-brown domed shell"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased on 2026/08/13 with 'Guess the Animal' and revealed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 70 ---
    paletteSurgeonfish:{
        name: "Palette Surgeonfish", 
        latin: "Paracanthurus hepatus", 
        image: "/pz2/images/animals/paletteSurgeonfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZWI1ZmMzY2MvU3VyZ2VvbmZpc2hfUGFsZXR0ZS5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJiYzAyODM4ZC04MTgwLTQ4YzMtODMzOC1hMzU3NTY5NGMyZDcifX0=", 
        headshot: "/pz2/images/animal_headshots/paletteSurgeonfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eb5fc3cc/Surgeonfish_Palette_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eb5fc3cc/Surgeonfish_Palette_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eb5fc3cc/Surgeonfish_Palette_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/palette-surgeonfish", 
        wiki: "https://en.wikipedia.org/wiki/Paracanthurus", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Acanthuridae", 
        genus: "Paracanthurus", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 35
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 8}, 
        collectiveAquarium: {min: 16, max: 30}, 
        matingSeason: [matingSeason.spring, matingSeason.summer, matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 3, 
        juvenileYears: 1, 
        adultYears: 29, 
        elderlyYears: 20, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 23, max: 28}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 120, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 164, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Pacific Ocean morph: Royal blue body with black back and yellow tail fin"
            }
        }, 

        colourmorphs: {
            indianOceanMorph: {
                name: "Indian Ocean Morph", 
                description: "Indian Ocean morph: Royal blue body with black back, yellow belly and yellow tail fin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eb5fc3cc/Surgeonfish_Palette_headshot_Albino.png"
            }, 
            indianOceanMorph: {
                name: "Indian Ocean Morph", 
                description: "Indian Ocean morph: Royal blue body with black back, yellow belly and yellow tail fin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/eb5fc3cc/Surgeonfish_Palette_headshot_Erythristic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed on 2026/06/06 during Wholesome Direct (Grey Wolf trailer) and confirmed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 71 ---
    boesemansRainbowfish:{
        name: "Boeseman's Rainbowfish", 
        latin: "Melanotaenia boesemani", 
        image: "/pz2/images/animals/boesemansRainbowfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMzg2YzczNDQvUmFpbmJvd2Zpc2hfQm9lc2VtYW5zLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/boesemansRainbowfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/386c7344/Rainbowfish_Boesemans_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/386c7344/Rainbowfish_Boesemans_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/386c7344/Rainbowfish_Boesemans_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/boeseman-s-rainbowfish", 
        wiki: "https://en.wikipedia.org/wiki/Boeseman%27s_rainbowfish", 
   
        class: "Actinopterygii", 
        order: "Atheriniformes", 
        family: "Melanotaeniidae", 
        genus: "Melanotaenia", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Oceania", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Colourful dominance displays", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 20}, 
        collectiveAquarium: {min: 30, max: 60}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.5, 
        interbirthMonths: 3, 
        juvenileYears: 0, 
        adultYears: 6, 
        elderlyYears: 8, 
        maturityAge: 0.5, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 25, max: 28}, 
        plantCoverage: {min: 20, max: 80}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 130, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 181, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.invasiveSpecies, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Shiny blue-orange gradient"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blunthead Cichlid", "Clown Loach", ""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 72 ---
    easternBrownSnake:{
        name: "Eastern Brown Snake", 
        latin: "Pseudonaja textilis", 
        image: "/pz2/images/animals/easternBrownSnake.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZDcxYjViN2YvVmlwZXJfRWFzdGVybkJyb3duLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/easternBrownSnake_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d71b5b7f/Viper_EasternBrown_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d71b5b7f/Viper_EasternBrown_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/eastern-brown-snake", 
        wiki: "https://en.wikipedia.org/wiki/Eastern_brown_snake", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Elapidae", 
        genus: "Pseudonaja", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.xericShallow, exhibitTerrain.xericDeep], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.oceania], 
        biomes: [biomes.desert, biomes.grassland, biomes.temperate], 
        nativeRangeMap: "Oceania", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        offspringPerMating: {min: 2, max: 3}, 
        preBirthMonths: 2.5, 
        interbirthMonths: 9, 
        juvenileYears: 2, 
        adultYears: 7, 
        elderlyYears: 15, 
        maturityAge: 2.5, 
        sterilityAge: "Death", 

        temperatureRange: {min: 23, max: 29}, 
        humidityRange: {min: 60, max: 85}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: null, 
        ambience: conservationTopics.savannahEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown scaled skin with pale underside"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "White scaled skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d71b5b7f/Viper_EasternBrown_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#9 from 2026/08/18."
    }, 
    // --- # 73 ---
    mexicanRedknee:{
        name: "Mexican Redknee", 
        latin: "Brachypelma hamorii", 
        image: "/pz2/images/animals/mexicanRedknee.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMTMyNWU0MTkvVGFyYW50dWxhX01leGljYW5SZWRrbmVlLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/mexicanRedknee_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1325e419/Tarantula_MexicanRedknee_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1325e419/Tarantula_MexicanRedknee_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/mexican-redknee", 
        wiki: "https://en.wikipedia.org/wiki/Brachypelma_hamorii", 
   
        class: "Arachnida", 
        order: "Araneae", 
        family: "Theraphosidae", 
        genus: "Brachypelma", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.vulnerable, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.desert, biomes.tropical, biomes.temperate], 
        nativeRangeMap: "North America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.summer, matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 2, 
        interbirthMonths: 10, 
        juvenileYears: 5, 
        adultYears: 20, 
        elderlyYears: 30, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        temperatureRange: {min: 23, max: 29}, 
        humidityRange: {min: 40, max: 60}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.arachnidEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.populationFragmentation, conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.forestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black hairy abdomen, orange-black cephalothorax, orange-red leg joints"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#9 from 2026/08/18."
    }, 

    // --- Zoopedia bundle#10 2026/08/25 --- 

    // --- # 74 ---
    eurasianBeaver:{
        name: "Eurasian Beaver", 
        latin: "Castor fiber", 
        image: "/pz2/images/animals/eurasianBeaver.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOGExYTgwYWMvQmVhdmVyX0V1cmFzaWFuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImJjMDI4MzhkLTgxODAtNDhjMy04MzM4LWEzNTc1Njk0YzJkNyJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/eurasianBeaver_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8a1a80ac/Beaver_Eurasian_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8a1a80ac/Beaver_Eurasian_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8a1a80ac/Beaver_Eurasian_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/eurasian-beaver", 
        wiki: "https://en.wikipedia.org/wiki/Eurasian_beaver", 
   
        class: "Mammalia", 
        order: "Rodentia", 
        family: "Castoridae", 
        genus: "Castor", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.taiga, biomes.lakesRivers], 
        nativeRangeMap: "Europe, Asia", 
        wildlifeReserves: [wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.fenWetland, ecosystems.lakeTemperate, ecosystems.lakeTaiga, ecosystems.lakeLoch], 
        speciesRoles: [speciesRoles.wetlandEngineers, speciesRoles.smallPrey, speciesRoles.terrestrialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Family Group", 
                males: 2, 
                females: 2, 
                longevity: 15
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Family group lead by monogamous pair", 
        socialGroup: socialGroup.colony, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.winter], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 2, 
        groupMixedMax: 8, 
        maxMalesMixed: 8, 
        maxMalesBachelor: 2, 
        maxFemalesMixed: 8, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 3.5, 
        interbirthMonths: 9, 
        juvenileYears: 2, 
        adultYears: 7, 
        elderlyYears: 15, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 300, 
        landPerAddAdult: 35, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        waterArea: 210, 
        waterPerAddAdult: 26, 
        deepWaterArea: 45, 
        deepWaterPerAddAdult: 15, 
        diveDepth: 2, 

        temperatureRange: {min: -5, max: 30}, 
        plantCoverage: {min: 15, max: 100}, 
        grassRange: {min: 10, max: 60}, 
        sandRange: {min: 10, max: 60}, 
        soilRange: {min: 10, max: 60}, 
        rockRange: {min: 10, max: 60}, 
        waterloggedRange: {min: 0, max: 100}, 
        snowRange: {min: 0, max: 100}, 

        foodGrade1: "Young Branches and Leaves", 
        foodGrade1Cost: 304, 
        foodGrade1CostJuv: 152, 
        foodGrade2: "+ Root Vegetables", 
        foodGrade2Cost: 418, 
        foodGrade2CostJuv: 209, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.blockofFrozenFruit, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.veggieBundle], 
        toyEnrichment: [toyEnrichment.curioBall, toyEnrichment.platformFloats, toyEnrichment.rubberDuck, toyEnrichment.smallBall, toyEnrichment.smallIceBall, toyEnrichment.submarineBuoy, toyEnrichment.waterJet, toyEnrichment.waterJetRock], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Aquatic", 
                value: 15, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Trees", 
                value: 4, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Platform Floats", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Beige-brown thick fur"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light brown thick fur"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Brown thick fur"
            }
        }, 

        colourmorphs: {
            darkerVariation: {
                name: "Darker Variation", 
                description: "Black/Dark/Red-brown thick fur", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8a1a80ac/Beaver_Eurasian_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed in the gameplay trailer on 2026/06/07, was part of Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 75 ---
    sundaPangolin:{
        name: "Sunda Pangolin", 
        latin: "Manis javanica", 
        image: "/pz2/images/animals/sundaPangolin.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMDMzNTlhMTAvUGFuZ29saW5fU3VuZGEuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiYmMwMjgzOGQtODE4MC00OGMzLTgzMzgtYTM1NzU2OTRjMmQ3In19", 
        headshot: "/pz2/images/animal_headshots/sundaPangolin_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/03359a10/Pangolin_Sunda_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/03359a10/Pangolin_Sunda_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/03359a10/Pangolin_Sunda_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sunda-pangolin", 
        wiki: "https://en.wikipedia.org/wiki/Sunda_pangolin", 
   
        class: "Mammalia", 
        order: "Pholidota", 
        family: "Manidae", 
        genus: "Manis", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 3500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves: [wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.lowlandRainforest], 
        speciesRoles: [speciesRoles.soilRooters, speciesRoles.smallPrey], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 20, 
                immunity: 15, 
                geneticDiversity: 25
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                immunity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 5.9, 
        interbirthMonths: 6, 
        juvenileYears: 2, 
        adultYears: 4, 
        elderlyYears: 14, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 3, 
        landArea: 35, 
        landPerAddAdult: 35, 
        shelterArea: 5, 
        shelterPerAddAdult: 5, 
        climbableArea: 16, 
        climbablePerAddAdult: 4, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 25, max: 100}, 
        grassRange: {min: 10, max: 50}, 
        sandRange: {min: 0, max: 30}, 
        soilRange: {min: 40, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Ground Meat", 
        foodGrade1Cost: 483, 
        foodGrade1CostJuv: 241.5, 
        foodGrade2: "+ Mealworms", 
        foodGrade2Cost: 679, 
        foodGrade2CostJuv: 339.5, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.animalBurrowSmall, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.forageBox, foodEnrichment.naturalTermiteMound, foodEnrichment.slowFeeder, foodEnrichment.termiteMound], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.herbScentMarker, toyEnrichment.tennisBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.insectivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.traditionalMedicine, conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.listeriosis, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: true, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Animal Burrow - Small", 
                value: 1, 
                valueType: "Object"
            }, 
            req2: {
                requirement: "Natural Termite Mound", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Water Surface Area", 
                value: 5, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey layered scales and brown skin"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light grey layered scales and brown skin"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Grey-black layered scales and brown skin"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased on 2026/08/20 with 'Guess the Animal' and revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 76 ---
    blackWildebeest:{
        name: "Black Wildebeest", 
        latin: "Connochaetes gnou", 
        image: "/pz2/images/animals/blackWildebeest.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNDViYzllYjAvV2lsZGViZWVzdF9CbGFjay5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI3NmY0Njk0Yy02ZjZjLTQwNTktYWYxZS03ZDQ0YTczMWI4MjkifX0=", 
        headshot: "/pz2/images/animal_headshots/blackWildebeest_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/45bc9eb0/Wildebeest_Black_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/45bc9eb0/Wildebeest_Black_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/45bc9eb0/Wildebeest_Black_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/black-wildebeest", 
        wiki: "https://en.wikipedia.org/wiki/Black_wildebeest", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Connochaetes", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Southern Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.grassland], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 4
            }, 
            femaleGroup: {
                females: 4
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Territory bulls, female hierarchy within herd", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 4, 
        groupMixedMax: 20, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 9, 
        maxFemalesMixed: 19, 
        maxFemalesBachelor: 20, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.5, 
        interbirthMonths: 4, 
        juvenileYears: 2, 
        adultYears: 12, 
        elderlyYears: 8, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 410, 
        landPerAddAdult: 40, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 30, max: 80}, 
        grassLong: {min: 25, max: 80}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 20, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 169, 
        foodGrade1CostJuv: 84.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 228, 
        foodGrade2CostJuv: 114, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederSmall, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder, foodEnrichment.veggieJellyCake], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.suspendedBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.geneticBottlenecks, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Bushes", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Water Surface Area", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Grass", 
                value: 15, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown coat, white mane and tail"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Red-brown coat, white mane and tail"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Black coat, white mane and tail"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White coat", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/45bc9eb0/Wildebeest_Black_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: ["Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 77 ---
    nileMonitor:{
        name: "Nile Monitor", 
        latin: "Varanus niloticus", 
        image: "/pz2/images/animals/nileMonitor.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYjNhMDc0MDcvTGl6YXJkX05pbGVNb25pdG9yLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijc2ZjQ2OTRjLTZmNmMtNDA1OS1hZjFlLTdkNDRhNzMxYjgyOSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/nileMonitor_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b3a07407/Lizard_NileMonitor_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b3a07407/Lizard_NileMonitor_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b3a07407/Lizard_NileMonitor_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/nile-monitor", 
        wiki: "https://en.wikipedia.org/wiki/Nile_monitor", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Varanidae", 
        genus: "Varanus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 2, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.wetlands], 
        nativeRangeMap: "Sub-Saharan Africa and Nile Delta", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.swamp, ecosystems.wetland, ecosystems.riverine], 
        speciesRoles: [speciesRoles.predators, speciesRoles.scavengers], 
        rolesRequired: [speciesRoles.predators], 
        releaseGroups: {
            solitaryMale: {
                males: 1
            }, 
            solitaryFemale: {
                females: 1
            }
        }, 

        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 3, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 3, 
        maxFemalesMixed: 2, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 2, max: 8}, 
        preBirthMonths: 6.5, 
        interbirthMonths: 11, 
        juvenileYears: 4, 
        adultYears: 5, 
        elderlyYears: 11, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 0.5, 
        landArea: 220, 
        landPerAddAdult: 40, 
        waterArea: 30, 
        waterPerAddAdult: 15, 
        diveDepth: 3, 

        temperatureRange: {min: 20, max: 41}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 0, max: 50}, 
        sandRange: {min: 0, max: 40}, 
        soilRange: {min: 30, max: 80}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 20, max: 70}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Rodents", 
        foodGrade1Cost: 125, 
        foodGrade1CostJuv: 62.5, 
        foodGrade2: "+ Meat Cuts", 
        foodGrade2Cost: 172, 
        foodGrade2CostJuv: 86, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.buriedNest, shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.frozenBloodPumpkin, foodEnrichment.restraintFeeder], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.mudBath, toyEnrichment.platformFloats, toyEnrichment.preyScentedSack, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.smallBall, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.avianTuberculosis, diseases.campylobacteriosis, diseases.nematodiasis, diseases.salmonellosis, diseases.ulcerativeDermatitis, diseases.ulcerativeStomatitis], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Restraint Feeder", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Soil", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Shelter Space", 
                value: 40, 
                valueType: "m²"
            }, 
            req5: {
                requirement: "Deep Water Surface Area", 
                value: 40, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Green-brown scaled skin with yellow markings"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light brown scaled skin with yellow markings"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark brown scaled skin with yellow markings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: Pale skin with pale yellow markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b3a07407/Lizard_NileMonitor_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 78 ---
    clownTriggerfish:{
        name: "Clown Triggerfish", 
        latin: "Balistoides conspicillum", 
        image: "/pz2/images/animals/clownTriggerfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjVmNzc4ZDQvVHJpZ2dlcmZpc2hfQ2xvd24uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNzZmNDY5NGMtNmY2Yy00MDU5LWFmMWUtN2Q0NGE3MzFiODI5In19", 
        headshot: "/pz2/images/animal_headshots/clownTriggerfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65f778d4/Triggerfish_Clown_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65f778d4/Triggerfish_Clown_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/65f778d4/Triggerfish_Clown_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/clown-triggerfish", 
        wiki: "https://en.wikipedia.org/wiki/Clown_triggerfish", 
   
        class: "Actinopterygii", 
        order: "Tetraodontiformes", 
        family: "Balistidae", 
        genus: "Balistoides", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 3, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 20, 
                immunity: 15
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 20, 
                fertility: 15
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 15, 
                fertility: 20, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Males guard and maintain territories", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 2}, 
        preBirthMonths: 0, 
        interbirthMonths: 3, 
        juvenileYears: 4, 
        adultYears: 4, 
        elderlyYears: 12, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1, 
        deepWaterArea: 16, 
        deepWaterPerAddAdult: 16, 
        diveDepth: 2, 

        temperatureRange: {min: 23, max: 30}, 
        plantCoverage: {min: 0, max: 100}, 
        grassRange: null, 
        sandRange: null, 
        sandFine: {min: 30, max: 80}, 
        sandCoarse: {min: 0, max: 5}, 
        soilRange: {min: 0, max: 50}, 
        rockRange: {min: 20, max: 70}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Krill", 
        foodGrade1Cost: 132, 
        foodGrade1CostJuv: 66, 
        foodGrade2: "+ Shrimp", 
        foodGrade2Cost: 185, 
        foodGrade2CostJuv: 92.5, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish, feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bubbleBlowerAirstone, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Coral", 
                value: 12, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Aquatic Feeder - Flakes", 
                value: 1, 
                valueType: "Object"
            }, 
            req5: {
                requirement: "Fine Sand", 
                value: 30, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black-white spotted scales with yellow and pink markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 79 ---
    sailfinSnapper:{
        name: "Sailfin Snapper", 
        latin: "Symphorichthys spilurus", 
        image: "/pz2/images/animals/sailfinSnapper.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYmFjZGRkNjcvU25hcHBlcl9TYWlsZmluLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijc2ZjQ2OTRjLTZmNmMtNDA1OS1hZjFlLTdkNDRhNzMxYjgyOSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/sailfinSnapper_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bacddd67/Snapper_Sailfin_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bacddd67/Snapper_Sailfin_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/bacddd67/Snapper_Sailfin_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sailfin-snapper", 
        wiki: "https://en.wikipedia.org/wiki/Sailfin_snapper", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Lutjanidae", 
        genus: "Symphorichthys", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.asia, nativeRange.oceania], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 5, 
                females: 5, 
                longevity: 15, 
                geneticDiversity: 20
            }, 
            solitaryMale: {
                males: 1, 
                immunity: 15
            }, 
            solitaryFemale: {
                females: 1, 
                fertility: 15
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Aggressive over limited resources", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 10, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 10, 
        maxFemalesBachelor: 10, 

        offspringPerMating: {min: 1, max: 6}, 
        preBirthMonths: 0, 
        interbirthMonths: 6, 
        juvenileYears: 4, 
        adultYears: 11, 
        elderlyYears: 5, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 1, 
        deepWaterArea: 40, 
        deepWaterPerAddAdult: 40, 
        diveDepth: 2, 

        temperatureRange: {min: 22, max: 29}, 
        plantCoverage: {min: 20, max: 60}, 
        grassRange: null, 
        sandRange: {min: 30, max: 80}, 
        soilRange: {min: 0, max: 20}, 
        rockRange: {min: 20, max: 70}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Krill", 
        foodGrade1Cost: 121, 
        foodGrade1CostJuv: 60.5, 
        foodGrade2: "+ Shrimp", 
        foodGrade2Cost: 166, 
        foodGrade2CostJuv: 83, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish, feeders.aquaticFeederFlakes], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bubbleBlowerAirstone, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation], 
        ambience: conservationTopics.reefEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Rocks", 
                value: 5, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Coral", 
                value: 12, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Coarse Sand", 
                value: 30, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow body with blue horizontal banding and black tail spot"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 80 ---
    cloudlessSulphur:{
        name: "Cloudless Sulphur", 
        latin: "Phoebis sennae", 
        image: "/pz2/images/animals/cloudlessSulphur.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMzE3OGNmOTQvQnV0dGVyZmx5X0Nsb3VkbGVzc1N1bHBodXIuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNzZmNDY5NGMtNmY2Yy00MDU5LWFmMWUtN2Q0NGE3MzFiODI5In19", 
        headshot: "/pz2/images/animal_headshots/cloudlessSulphur_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3178cf94/Butterfly_CloudlessSulphur_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/3178cf94/Butterfly_CloudlessSulphur_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/cloudless-sulphur", 
        wiki: "https://en.wikipedia.org/wiki/Phoebis_sennae", 
   
        class: "Insecta", 
        order: "Lepidoptera", 
        family: "Pieridae", 
        genus: "Phoebis", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.avian, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitWalkthrough], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.northAmerica, nativeRange.southAmerica], 
        biomes: [biomes.grassland, biomes.temperate, biomes.taiga], 
        nativeRangeMap: "North and South America", 

        dominance: "None", 
        socialGroup: socialGroup.swarm, 
        collectiveExhibit: {min: 1, max: 15}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 11, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 1, 
        maturityAge: 0.1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 21, max: 28}, 
        humidityRange: {min: 50, max: 84}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.nectarivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.beePopulationDecline, conservationTopics.landSharingvsLandSparing], 
        ambience: conservationTopics.grasslandEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Citrus-green wings and body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["European Peacock", "Menelaus Blue Morpho", "", "Old World Swallowtail", "Sri Lankan Rose"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 
    // --- # 81 ---
    giantTigerLandSnail:{
        name: "Giant Tiger Land Snail", 
        latin: "Achatina achatina", 
        image: "/pz2/images/animals/giantTigerLandSnail.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNGY2ZDFmYzEvU25haWxfR2lhbnRUaWdlckxhbmQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNzZmNDY5NGMtNmY2Yy00MDU5LWFmMWUtN2Q0NGE3MzFiODI5In19", 
        headshot: "/pz2/images/animal_headshots/giantTigerLandSnail_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f6d1fc1/Snail_GiantTigerLand_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4f6d1fc1/Snail_GiantTigerLand_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/giant-tiger-land-snail", 
        wiki: "https://en.wikipedia.org/wiki/Achatina_achatina", 
   
        class: "Gastropoda", 
        order: "Stylommatophora", 
        family: "Achatinidae", 
        genus: "Achatina", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.notEvaluated, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland, biomes.tropical], 
        nativeRangeMap: "Africa", 

        dominance: "None", 
        socialGroup: null, 
        collectiveExhibit: {min: 1, max: 20}, 
        matingSeason: [matingSeason.winter], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 3, 

        offspringPerMating: {min: 2, max: 7}, 
        preBirthMonths: 1, 
        interbirthMonths: 35, 
        juvenileYears: 2, 
        adultYears: 4, 
        elderlyYears: 10, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        temperatureRange: {min: 20, max: 28}, 
        humidityRange: {min: 70, max: 80}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.molluscEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Orange-red striped shell and beige body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#10 from 2026/08/25."
    }, 

    // --- Zoopedia bundle#11 2026/09/01 --- 

    // --- # 82 ---
    eurasianBittern:{
        name: "Eurasian Bittern", 
        latin: "Botaurus stellaris", 
        image: "/pz2/images/animals/eurasianBittern.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYjgxMGNhYTgvQml0dGVybl9FdXJhc2lhbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxNDQwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI3NmY0Njk0Yy02ZjZjLTQwNTktYWYxZS03ZDQ0YTczMWI4MjkifX0=", 
        headshot: "/pz2/images/animal_headshots/eurasianBittern_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b810caa8/Bittern_Eurasian_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b810caa8/Bittern_Eurasian_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/b810caa8/Bittern_Eurasian_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/eurasian-bittern", 
        wiki: "https://en.wikipedia.org/wiki/Eurasian_bittern", 
   
        class: "Aves", 
        order: "Pelecaniformes", 
        family: "Ardeidae", 
        genus: "Botaurus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 2, 
        franchiseAccreditation: 2, 
    
        nativeRange: [nativeRange.africa, nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.temperate, biomes.wetlands], 
        nativeRangeMap: "Europe, Asia, Africa", 
        wildlifeReserves: [wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.polandReserve, 
        ecosystems: [ecosystems.lowlandMarsh, ecosystems.fenWetland], 
        speciesRoles: [speciesRoles.predators, speciesRoles.aerialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 15
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 15
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.average, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 3, max: 6}, 
        preBirthMonths: 1, 
        interbirthMonths: 12, 
        juvenileYears: 1, 
        adultYears: 7, 
        elderlyYears: 3, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 40, 
        landPerAddAdult: 40, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 20, 
        flyablePerAddAdult: 20, 
        waterArea: 25, 
        waterPerAddAdult: 15, 

        temperatureRange: {min: -6, max: 25}, 
        plantCoverage: {min: 20, max: 60}, 
        grassRange: null, 
        grassLong: {min: 30, max: 100}, 
        sandRange: {min: 0, max: 10}, 
        soilRange: {min: 10, max: 30}, 
        rockRange: {min: 0, max: 30}, 
        waterloggedRange: {min: 20, max: 100}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Small Whole Fish", 
        foodGrade1Cost: 191, 
        foodGrade1CostJuv: 95.5, 
        foodGrade2: "+ Freshwater Crustaceans", 
        foodGrade2Cost: 264, 
        foodGrade2CostJuv: 132, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.waterPlatformNestSmall, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.slowFeeder], 
        toyEnrichment: [toyEnrichment.mirrorMobile, toyEnrichment.platformFloats, toyEnrichment.rattle, toyEnrichment.sprinkler, toyEnrichment.tennisBall], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.wetlandEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Coarse Sand", 
                value: 20, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Reed", 
                value: 15, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Sprinkler", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Tan body with brown markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Teased on 2026/08/27 with 'Guess the Animal' and revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 83 ---
    sableAntelope:{
        name: "Sable Antelope", 
        latin: "Hippotragus niger", 
        image: "/pz2/images/animals/sableAntelope.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMmJmYjQwN2YvQW50ZWxvcGVfU2FibGUuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTQ0MCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNzZmNDY5NGMtNmY2Yy00MDU5LWFmMWUtN2Q0NGE3MzFiODI5In19", 
        headshot: "/pz2/images/animal_headshots/sableAntelope_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2bfb407f/Antelope_Sable_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2bfb407f/Antelope_Sable_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/2bfb407f/Antelope_Sable_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sable-antelope", 
        wiki: "https://en.wikipedia.org/wiki/Sable_antelope", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Hippotraginae", 
        genus: "Hippotragus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.grassland, ecosystems.savannah], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey, speciesRoles.lowBrowsers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Herd", 
                males: 1, 
                females: 6, 
                geneticDiversity: 20
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 3, 
                longevity: 15
            }, 
            femaleGroup: {
                females: 6, 
                longevity: 15
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Dominant male bull, female family hierarchy", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.veryEasy, 

        groupSizeMin: 3, 
        groupMixedMax: 11, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 6, 
        maxFemalesMixed: 10, 
        maxFemalesBachelor: 11, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.5, 
        interbirthMonths: 3, 
        juvenileYears: 1, 
        adultYears: 13, 
        elderlyYears: 7, 
        maturityAge: 1.5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 450, 
        landPerAddAdult: 60, 
        shelterArea: 12.5, 
        shelterPerAddAdult: 12.5, 

        temperatureRange: {min: 14, max: 36}, 
        plantCoverage: {min: 0, max: 30}, 
        grassRange: {min: 30, max: 100}, 
        grassLong: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 30}, 
        soilRange: {min: 10, max: 40}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 244, 
        foodGrade1CostJuv: 122, 
        foodGrade2: "Herbivore Pellets", 
        foodGrade2Cost: 334, 
        foodGrade2CostJuv: 167, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Grass", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Spreading Crown", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Rocks", 
                value: 4, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standardMale: {
                name: "Standard", 
                description: "Male: Black coat with white markings"
            }, 
            standardFemale: {
                name: "Standard", 
                description: "Female: Red-brown coat with white markings"
            }, 
            standardFemaleLight: {
                name: "Standard", 
                description: "Female: Tan coat with white markings"
            }, 
            standardFemaleDark: {
                name: "Standard", 
                description: "Female: Dark brown coat with white markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 84 ---
    ringTailedLemur:{
        name: "Ring-Tailed Lemur", 
        latin: "Lemur catta", 
        image: "/pz2/images/animals/ringTailedLemur.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMjkzYWM3NWEvTGVtdXJfUmluZ1RhaWxlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxNDQwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI3NmY0Njk0Yy02ZjZjLTQwNTktYWYxZS03ZDQ0YTczMWI4MjkifX0=", 
        headshot: "/pz2/images/animal_headshots/ringTailedLemur_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/293ac75a/Lemur_RingTailed_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/293ac75a/Lemur_RingTailed_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/293ac75a/Lemur_RingTailed_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/ring-tailed-lemur", 
        wiki: "https://en.wikipedia.org/wiki/Ring-tailed_lemur", 
   
        class: "Mammalia", 
        order: "Primates", 
        family: "Lemuridae", 
        genus: "Lemur", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Family Group", 
                males: 2, 
                females: 3, 
                fertility: 15, 
                geneticDiversity: 20
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Matriarchal", 
        socialGroup: socialGroup.troop, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 30, 
        maxMalesMixed: 29, 
        maxMalesBachelor: 30, 
        maxFemalesMixed: 29, 
        maxFemalesBachelor: 30, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 4.4, 
        interbirthMonths: 8, 
        juvenileYears: 3, 
        adultYears: 13, 
        elderlyYears: 11, 
        maturityAge: 3, 
        sterilityAge: 16, 

        barrierStrength: 2, 
        barrierHeight: 3, 
        landArea: 210, 
        landPerAddAdult: 8, 
        shelterArea: 2, 
        shelterPerAddAdult: 2, 
        climbableArea: 20, 
        climbablePerAddAdult: 4, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 10, max: 100}, 
        grassRange: null, 
        grassShort: {min: 10, max: 40}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 280, 
        foodGrade1CostJuv: 140, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 378, 
        foodGrade2CostJuv: 189, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedForager, foodEnrichment.suspendedPerchFeeder, foodEnrichment.suspendedPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.musicalKeyboard, toyEnrichment.tennisBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 18, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Fruit Bearing Tree", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Climbing Area", 
                value: 90, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey-brown fur, white and black ringed tail"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light grey fur, white and black ringed tail"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark grey fur, white and black ringed tail"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: White fur, white and black ringed rail", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/293ac75a/Lemur_RingTailed_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["Golden Lion Tamarin"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 85 ---
    komodoDragon:{
        name: "Komodo Dragon", 
        latin: "Varanus komodoensis", 
        image: "/pz2/images/animals/komodoDragon.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMDhhZmJjNWQvTGl6YXJkX0tvbW9kb0RyYWdvbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxNDQwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI3NmY0Njk0Yy02ZjZjLTQwNTktYWYxZS03ZDQ0YTczMWI4MjkifX0=", 
        headshot: "/pz2/images/animal_headshots/komodoDragon_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/08afbc5d/Lizard_KomodoDragon_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/08afbc5d/Lizard_KomodoDragon_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/08afbc5d/Lizard_KomodoDragon_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/komodo-dragon", 
        wiki: "https://en.wikipedia.org/wiki/Komodo_dragon", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Varanidae", 
        genus: "Varanus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical, biomes.wetlands, biomes.mangrove], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                immunity: 20
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 30, 
                immunity: 20
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Feeding order based on size", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 2, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 8, 
        interbirthMonths: 11, 
        juvenileYears: 8, 
        adultYears: 15, 
        elderlyYears: 7, 
        maturityAge: 8, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 285, 
        landPerAddAdult: 285, 
        shelterArea: 25, 
        shelterPerAddAdult: 25, 
        waterArea: 15, 
        waterPerAddAdult: 15, 
        diveDepth: 3, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 10, max: 40}, 
        grassRange: {min: 0, max: 50}, 
        sandRange: {min: 0, max: 40}, 
        soilRange: {min: 30, max: 100}, 
        rockRange: {min: 0, max: 30}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 353, 
        foodGrade1CostJuv: 176.5, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 499, 
        foodGrade2CostJuv: 249.5, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.moundNestLarge, shelters.jettyBeddingPlatform, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.frozenBloodPumpkin, foodEnrichment.restraintFeeder, foodEnrichment.ribbedFeeder], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.mudBath, toyEnrichment.platformFloats, toyEnrichment.preyScentedSack, toyEnrichment.rubberDuck, toyEnrichment.rubbingPad, toyEnrichment.rubbingPadBark, toyEnrichment.smallBall, toyEnrichment.smallIceBall, toyEnrichment.submarineBuoy], 
        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.foodScarcity], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.avianTuberculosis, diseases.campylobacteriosis, diseases.nematodiasis, diseases.salmonellosis, diseases.ulcerativeDermatitis, diseases.ulcerativeStomatitis], 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Restraint Feeder", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Soil", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Deep Water Surface Area", 
                value: 40, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Dull dark brown scaled skin"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 86 ---
    pacificBluefinTuna:{
        name: "Pacific Bluefin Tuna", 
        latin: "Thunnus orientalis", 
        image: "/pz2/images/animals/pacificBluefinTuna.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvOGY1NTc5ZTEvVHVuYV9QYWNpZmljQmx1ZWZpbi5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxNDQwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI3NmY0Njk0Yy02ZjZjLTQwNTktYWYxZS03ZDQ0YTczMWI4MjkifX0=", 
        headshot: "/pz2/images/animal_headshots/pacificBluefinTuna_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f5579e1/Tuna_PacificBluefin_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f5579e1/Tuna_PacificBluefin_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/8f5579e1/Tuna_PacificBluefin_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/pacific-bluefin-tuna", 
        wiki: "https://en.wikipedia.org/wiki/pacific_bluefin_tuna", 
   
        class: "Actinopterygii", 
        order: "Scombriformes", 
        family: "Scombridae", 
        genus: "Thunnus", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.nearThreatened, 
  
        maxAnimalAppeal: 2000, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.pacificOcean], 
        biomes: [biomes.openSea], 
        nativeRangeMap: "Pacific Ocean", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 45
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveAquarium: {min: 10, max: 30}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 5, 
        adultYears: 21, 
        elderlyYears: 15, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        deepWaterArea: 200, 
        deepWaterPerAddAdult: 60, 

        temperatureRange: {min: 17, max: 26}, 
        plantCoverage: {min: 0, max: 10}, 

        foodGrade1: "Fish Cuts", 
        foodGrade1Cost: 278, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 392, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.piscivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation], 
        ambience: conservationTopics.oceanEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Blue-black back and fins, silver body and yellow dorsal spines"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocellated Eagle Ray", "Pacific Sardine", "Palette Surgeonfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 87 ---
    bluespineUnicornfish:{
        name: "Bluespine Unicornfish", 
        latin: "Naso unicornis", 
        image: "/pz2/images/animals/bluespineUnicornfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNDkwOTYyNGIvVW5pY29ybmZpc2hfQmx1ZXNwaW5lLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE0NDAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijc2ZjQ2OTRjLTZmNmMtNDA1OS1hZjFlLTdkNDRhNzMxYjgyOSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/bluespineUnicornfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4909624b/Unicornfish_Bluespine_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4909624b/Unicornfish_Bluespine_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/4909624b/Unicornfish_Bluespine_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/bluespine-unicornfish", 
        wiki: "https://en.wikipedia.org/wiki/Bluespine_unicornfish", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Acanthuridae", 
        genus: "Naso", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs and coasts", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            name: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 6}, 
        collectiveAquarium: {min: 10, max: 20}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 11, 
        juvenileYears: 4, 
        adultYears: 51, 
        elderlyYears: 55, 
        maturityAge: 4, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 24, max: 29}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Algae Pellets", 
        foodGrade1Cost: 116, 
        foodGrade2: "+ Blanched Vegetables", 
        foodGrade2Cost: 158, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.overexploitation], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Silvery-grey body with blue markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 88 ---
    desertHornedViper:{
        name: "Desert Horned Viper", 
        latin: "Cerastes cerastes", 
        image: "/pz2/images/animals/desertHornedViper.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMTkzMWY1NjEvVmlwZXJfRGVzZXJ0SG9ybmVkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE0NDAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6Ijc2ZjQ2OTRjLTZmNmMtNDA1OS1hZjFlLTdkNDRhNzMxYjgyOSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/desertHornedViper_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1931f561/Viper_DesertHorned_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/1931f561/Viper_DesertHorned_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/desert-horned-viper", 
        wiki: "https://en.wikipedia.org/wiki/Cerastes_cerastes", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Viperidae", 
        genus: "Cerastes", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.xericShallow, exhibitTerrain.xericDeep], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.africa, nativeRange.asia], 
        biomes: [biomes.desert], 
        nativeRangeMap: "Africa, Asia", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 2.2, 
        interbirthMonths: 10, 
        juvenileYears: 2, 
        adultYears: 12, 
        elderlyYears: 18, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        temperatureRange: {min: 23, max: 31}, 
        humidityRange: {min: 15, max: 25}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.desertEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Sandy scaled skin with brown markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 
    // --- # 89 ---
    yellowAnaconda:{
        name: "Yellow Anaconda", 
        latin: "Eunectes notaeus", 
        image: "/pz2/images/animals/yellowAnaconda.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNTE4YWM4M2YvQ29uc3RyaWN0b3JfWWVsbG93QW5hY29uZGEuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTQ0MCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiNzZmNDY5NGMtNmY2Yy00MDU5LWFmMWUtN2Q0NGE3MzFiODI5In19", 
        headshot: "/pz2/images/animal_headshots/yellowAnaconda_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/518ac83f/Constrictor_YellowAnaconda_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/518ac83f/Constrictor_YellowAnaconda_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/yellow-anaconda", 
        wiki: "https://en.wikipedia.org/wiki/Yellow_anaconda", 
   
        class: "Reptilia", 
        order: "Squamata", 
        family: "Boidae", 
        genus: "Eunectes", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.grassland, biomes.wetlands], 
        nativeRangeMap: "South America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 6, 
        interbirthMonths: 6, 
        juvenileYears: 3, 
        adultYears: 12, 
        elderlyYears: 23, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        temperatureRange: {min: 25, max: 30}, 
        humidityRange: {min: 80, max: 90}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.reptileEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.traditionalMedicine], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Yellow body with black markings"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White body with yellow markings", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/518ac83f/Constrictor_YellowAnaconda_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#11 from 2026/09/01."
    }, 

    // --- Zoopedia bundle#12 2026/09/08 --- 

    // --- # 90 ---
    przewalskisHorse:{
        name: "Przewalski's Horse", 
        latin: "Equus ferus przewalskii", 
        image: "/pz2/images/animals/przewalskisHorse.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMjk1MDVjNDUvSG9yc2VfUHJ6ZXdhbHNraXMuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiZjhkODVmNmMtZmZlMi00ZWNhLThmNTgtMDI5NzVmYjYxMjQyIn19", 
        headshot: "/pz2/images/animal_headshots/przewalskisHorse_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/29505c45/Horse_Przewalskis_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/29505c45/Horse_Przewalskis_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/29505c45/Horse_Przewalskis_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/przewalski-s-horse", 
        wiki: "https://en.wikipedia.org/wiki/Przewalski%27s_horse", 
   
        class: "Mammalia", 
        order: "Perissodactyla", 
        family: "Equidae", 
        genus: "Equus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "(Re)introduced to Asian steppe habitats", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3, 
                longevity: 15, 
                geneticDiversity: 20
            }
        }, 

        temperament: temperament.confident, 
        dominance: "1 dominant male per group, females ranked by age", 
        socialGroup: socialGroup.harem, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 3, 
        groupMixedMax: 8, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 8, 
        maxFemalesMixed: 7, 
        maxFemalesBachelor: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 12, 
        interbirthMonths: 12, 
        juvenileYears: 2, 
        adultYears: 21, 
        elderlyYears: 13, 
        maturityAge: 2, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 460, 
        landPerAddAdult: 140, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: -26, max: 36}, 
        plantCoverage: {min: 0, max: 60}, 
        grassRange: {min: 40, max: 100}, 
        sandRange: {min: 0, max: 30}, 
        soilRange: {min: 10, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 100}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 368, 
        foodGrade1CostJuv: 184, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 507, 
        foodGrade2CostJuv: 253.5, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederHanging, foodEnrichment.barrelFeederLarge, foodEnrichment.grazingBallFeeder, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.curioBall, toyEnrichment.grabBall, toyEnrichment.herbScentMarker, toyEnrichment.largeBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubberChicken, toyEnrichment.rubbingPillar], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.vocalAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.geneticBottlenecks, conservationTopics.poachingAndTheExoticPetTrade, conservationTopics.speciesReintroduction], 
        ambience: conservationTopics.grasslandEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.glanders, diseases.listeriosis, diseases.mrsa, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Long Grass", 
                value: 40, 
                valueType: "m²"
            }, 
            req2: {
                requirement: "Sand", 
                value: 30, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Grazing Ball Feeder", 
                value: 3, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Grass", 
                value: 12, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Dun coat with dark primitive markings"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Beige coat with dark primitive markings"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Tan coat with dark primitive markings"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Red Deer"], 

        album: null, 

        notes: "Revealed on 2026/08/15 via social media ads, was part of Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 91 ---
    nyala:{
        name: "Nyala", 
        latin: "Tragelaphus angasii", 
        image: "/pz2/images/animals/nyala.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvY2ZhMWVjN2EvQW50ZWxvcGVfTnlhbGEuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiZjhkODVmNmMtZmZlMi00ZWNhLThmNTgtMDI5NzVmYjYxMjQyIn19", 
        headshot: "/pz2/images/animal_headshots/nyala_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/cfa1ec7a/Antelope_Nyala_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/cfa1ec7a/Antelope_Nyala_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/cfa1ec7a/Antelope_Nyala_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/nyala", 
        wiki: "https://en.wikipedia.org/wiki/Nyala", 
   
        class: "Mammalia", 
        order: "Artiodactyla", 
        family: "Bovidae", 
        genus: "Tragelaphus", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitat, enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.grassland], 
        nativeRangeMap: "South-Eastern Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.greatRiftValleyReserve, 
        ecosystems: [ecosystems.denseForest], 
        speciesRoles: [speciesRoles.grazers, speciesRoles.terrestrialSeedDispersers, speciesRoles.mediumPrey], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                males: 1, 
                females: 3
            }, 
            maleGroup: {
                name: "Male Bachelor Herd", 
                males: 2
            }, 
            femaleGroup: {
                females: 4
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.herd, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 4, 
        maxFemalesBachelor: 5, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 7, 
        interbirthMonths: 5, 
        juvenileYears: 1, 
        adultYears: 12, 
        elderlyYears: 9, 
        maturityAge: 1.5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1.25, 
        landArea: 340, 
        landPerAddAdult: 0, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 0, max: 50}, 
        grassRange: {min: 30, max: 100}, 
        grassShort: {min: 25, max: 100}, 
        sandRange: {min: 0, max: 20}, 
        soilRange: {min: 0, max: 60}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Hay", 
        foodGrade1Cost: 175, 
        foodGrade1CostJuv: 87.5, 
        foodGrade2: "+ Herbivore Pellets", 
        foodGrade2Cost: 238, 
        foodGrade2CostJuv: 119, 

        feeders: [feeders.foodTrough, feeders.wallFeeder, feeders.groundWaterFountain, feeders.waterPipe], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.barrelFeederSmall, foodEnrichment.dogBall, foodEnrichment.hangingGrazerFeeder, foodEnrichment.melonFeeder, foodEnrichment.scarecrowFeeder], 
        toyEnrichment: [toyEnrichment.grabBall, toyEnrichment.mudBath, toyEnrichment.plantScreen, toyEnrichment.rubbingPillar, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.humanWildlifeConflict], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.footAndMouthDisease, diseases.listeriosis, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Rubbing Pillar", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Long Grass", 
                value: 50, 
                valueType: "m²"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Spreading Crown", 
                value: 5, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "African Savannah Social Group", 
                value: 1, 
                valueType: "Species"
            }
        }, 

        standardCoat: {
            standardMale: {
                name: "Standard", 
                description: "Male: Grey-brown shaggy coat and yellow legs with white stripes"
            }, 
            standardFemale: {
                name: "Standard", 
                description: "Female: Tan coat with white stripes"
            }, 
            standardFemaleLight: {
                name: "Standard", 
                description: "Female: Red coat with white stripes"
            }, 
            standardFemaleDark: {
                name: "Standard", 
                description: "Female: Red-brown coat with white stripes"
            }
        }, 

        colourmorphs: {
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Pale grey with white stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/cfa1ec7a/Antelope_Nyala_headshot_Leucistic.png"
            }, 
            piebald: {
                name: "Piebald", 
                description: "Piebald: Tan and pale grey pied coat coat with white stripes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/cfa1ec7a/Antelope_Nyala_headshot_Piebald.png"
            }
        }, 

        thrivingRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle", "White-Backed Vulture"], 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 92 ---
    whiteBackedVulture:{
        name: "White-Backed Vulture", 
        latin: "Gyps africanus", 
        image: "/pz2/images/animals/whiteBackedVulture.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNWNiODViYjAvVnVsdHVyZV9XaGl0ZUJhY2tlZC5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiJmOGQ4NWY2Yy1mZmUyLTRlY2EtOGY1OC0wMjk3NWZiNjEyNDIifX0=", 
        headshot: "/pz2/images/animal_headshots/whiteBackedVulture_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5cb85bb0/Vulture_WhiteBacked_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5cb85bb0/Vulture_WhiteBacked_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/5cb85bb0/Vulture_WhiteBacked_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/white-backed-vulture", 
        wiki: "https://en.wikipedia.org/wiki/White-backed_vulture", 
   
        class: "Aves", 
        order: "Accipitriformes", 
        family: "Accipitridae", 
        genus: "Gyps", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 4500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.africa], 
        biomes: [biomes.desert, biomes.grassland], 
        nativeRangeMap: "Africa", 
        wildlifeReserves: [wildlifeReserves.greatRiftValleyReserve, wildlifeReserves.tanzaniaReserve], 
        researchGate: wildlifeReserves.tanzaniaReserve, 
        ecosystems: [ecosystems.savannah], 
        speciesRoles: [speciesRoles.scavengers, speciesRoles.aerialForagers], 
        rolesRequired: [speciesRoles.predators], 
        releaseGroups: {
            mixedGroup: {
                name: "Colony", 
                males: 5, 
                females: 5, 
                longevity: 25, 
                fertility: 30, 
                immunity: 40, 
                geneticDiversity: 35
            }, 
            breedingPartners: {
                males: 1, 
                females: 1, 
                longevity: 30, 
                fertility: 40, 
                immunity: 25, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "None", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.autumn], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 6, 
        groupMixedMax: 80, 
        maxMalesMixed: 40, 
        maxMalesBachelor: 40, 
        maxFemalesMixed: 40, 
        maxFemalesBachelor: 40, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.8, 
        interbirthMonths: 10, 
        juvenileYears: 6, 
        adultYears: 12, 
        elderlyYears: 7, 
        maturityAge: 6, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 475, 
        landPerAddAdult: 100, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 60, 
        flyablePerAddAdult: 25, 

        temperatureRange: {min: 14, max: 41}, 
        plantCoverage: {min: 10, max: 40}, 
        grassRange: null, 
        grassShort: {min: 20, max: 80}, 
        sandRange: {min: 10, max: 70}, 
        soilRange: {min: 10, max: 70}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 582, 
        foodGrade1CostJuv: 291, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 810, 
        foodGrade2CostJuv: 405, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.canopyPlatformNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.perchFeeder, foodEnrichment.ribbedFeeder], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.rubberSnake, toyEnrichment.shreddingPerch, toyEnrichment.suspendedPerch], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.wildlifePoisoning, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.savannahEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Ribbed Feeder", 
                value: 4, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Climbable", 
                value: 20, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Canopy Platform Nest - Large", 
                value: 8, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Grey body and flight feathers, white back, and white fuzz on neck"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Black Wildebeest", "Blue Wildebeest", "Cape Buffalo", "", "", "Gemsbok", "Masai Giraffe", "Nyala", "Plains Zebra", "Reticulated Giraffe", "Sable Antelope", "Springbok", "Thomson's Gazelle"], 

        album: null, 

        notes: "Teased on 2026/09/03 with 'Guess the Animal' and revealed via Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 93 ---
    commonRudd:{
        name: "Common Rudd", 
        latin: "Scardinius erythrophthalmus", 
        image: "/pz2/images/animals/commonRudd.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNmRlZWE2MTkvUnVkZF9Db21tb24uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiOGU3OTNhMzEtMThkMS00M2ZiLTk3MzAtZDU1MDZhN2U5ZTNmIn19", 
        headshot: "/pz2/images/animal_headshots/commonRudd_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6deea619/Rudd_Common_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6deea619/Rudd_Common_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6deea619/Rudd_Common_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/common-rudd", 
        wiki: "https://en.wikipedia.org/wiki/Common_rudd", 
   
        class: "Actinopterygii", 
        order: "Cypriniformes", 
        family: "Leuciscidae", 
        genus: "Scardinius", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.europe, nativeRange.asia], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "Europe, Asia", 
        wildlifeReserves: [wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve, wildlifeReserves.scottishHighlands], 
        researchGate: wildlifeReserves.scottishHighlands, 
        ecosystems: [ecosystems.lakeLoch, ecosystems.lakeTaiga, ecosystems.lakeTemperate], 
        speciesRoles: [speciesRoles.underwaterGrazers], 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 30
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 15}, 
        collectiveAquarium: {min: 20, max: 50}, 
        matingSeason: [matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.5, 
        interbirthMonths: 11, 
        juvenileYears: 2, 
        adultYears: 7, 
        elderlyYears: 17, 
        maturityAge: 2.5, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 18, max: 24}, 
        plantCoverage: {min: 30, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 121, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 165, 

        salinity: [salinity.freshwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.crepuscularBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.invasiveSpecies], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Olive-silvery body with red fins"
            }
        }, 

        colourmorphs: {
            goldenMorph: {
                name: "Golden Morph", 
                description: "Golden body with red fins", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6deea619/Rudd_Common_headshot_Erythristic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: [""], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 94 ---
    lehmannsPoisonFrog:{
        name: "Lehmann's Poison Frog", 
        latin: "Oophaga lehmanni", 
        image: "/pz2/images/animals/lehmannsPoisonFrog.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvMDdmNGViYzYvVHJlZUZyb2dfTGVobWFubnNQb2lzb24uanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiOGU3OTNhMzEtMThkMS00M2ZiLTk3MzAtZDU1MDZhN2U5ZTNmIn19", 
        headshot: "/pz2/images/animal_headshots/lehmannsPoisonFrog_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/07f4ebc6/TreeFrog_LehmannsPoison_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/07f4ebc6/TreeFrog_LehmannsPoison_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/lehmann-s-poison-frog", 
        wiki: "https://en.wikipedia.org/wiki/Lehmann%27s_poison_frog", 
   
        class: "Amphibia", 
        order: "Anura", 
        family: "Dendrobatidae", 
        genus: "Oophaga", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.rainforestDry, exhibitTerrain.rainforestWet], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 1500, 
        careerAccreditation: 4, 
        franchiseAccreditation: 4, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "South America", 

        dominance: "None", 
        socialGroup: null, 
        collectiveExhibit: {min: 1, max: 8}, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 

        offspringPerMating: {min: 1, max: 4}, 
        preBirthMonths: 1, 
        interbirthMonths: 11, 
        juvenileYears: 1, 
        adultYears: 6, 
        elderlyYears: 12, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 26, max: 31}, 
        humidityRange: {min: 80, max: 90}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.insectivoreDiet, 
        conservationThreats: [conservationTopics.amphibianExtinctionCrisis, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: false, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black skin with bright orange banding"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 95 ---
    menelausBlueMorpho:{
        name: "Menelaus Blue Morpho", 
        latin: "Morpho menelaus", 
        image: "/pz2/images/animals/menelausBlueMorpho.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNzMyZTE3ZTkvQnV0dGVyZmx5X01lbmVsYXVzQmx1ZU1vcnBoby5qcGciLCJlZGl0cyI6eyJ3ZWJwIjp7InF1YWxpdHkiOjg1fSwidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjoxOTIwLCJmaXQiOiJjb250YWluIn0sInZlcnNpb24iOiI4ZTc5M2EzMS0xOGQxLTQzZmItOTczMC1kNTUwNmE3ZTllM2YifX0=", 
        headshot: "/pz2/images/animal_headshots/menelausBlueMorpho_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/732e17e9/Butterfly_MenelausBlueMorpho_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/732e17e9/Butterfly_MenelausBlueMorpho_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/menelaus-blue-morpho", 
        wiki: "https://en.wikipedia.org/wiki/Morpho_menelaus", 
   
        class: "Insecta", 
        order: "Lepidoptera", 
        family: "Nymphalidae", 
        genus: "Morpho", 

        DLC: DLC.basegame, 
        form: form.collective, 
        type: types.avian, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitWalkthrough], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.notEvaluated, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 2, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.grassland, biomes.tropical], 
        nativeRangeMap: "South America", 

        dominance: "None",  
        socialGroup: socialGroup.swarm, 
        collectiveExhibit: {min: 1, max: 15}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 8, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 1.2, 
        interbirthMonths: 3, 
        juvenileYears: 0, 
        adultYears: 0, 
        elderlyYears: 1, 
        maturityAge: 0.1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 21, max: 35}, 
        humidityRange: {min: 65, max: 85}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.theArthropodWorldTalk, 
        evolutionTopic: conservationTopics.insectEvolution, 
        animalTypesTopic: conservationTopics.walkingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Black-rimmed blue iridescent wings, black body"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Cloudless Sulphur", "European Peacock", "", "Old World Swallowtail", "Sri Lankan Rose"], 

        album: null, 

        notes: "Revealed via Zoopedia Bundle#12 from 2026/09/08."
    }, 
    // --- # 96 ---
    sumatranOrangutan:{
        name: "Sumatran Orangutan", 
        latin: "Pongo abelii", 
        image: "/pz2/images/animals/sumatranOrangutan.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNzM0YjgzMjIvT3Jhbmd1dGFuX1N1bWF0cmFuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6IjhlNzkzYTMxLTE4ZDEtNDNmYi05NzMwLWQ1NTA2YTdlOWUzZiJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/sumatranOrangutan_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/734b8322/Orangutan_Sumatran_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/734b8322/Orangutan_Sumatran_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/734b8322/Orangutan_Sumatran_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/sumatran-orangutan", 
        wiki: "https://en.wikipedia.org/wiki/Sumatran_orangutan", 
   
        class: "Mammalia", 
        order: "Primates", 
        family: "Hominidae", 
        genus: "Pongo", 

        DLC: DLC.basegame, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 8500, 
        careerAccreditation: 3, 
        franchiseAccreditation: 5, 

        nativeRange: [nativeRange.asia], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "Southeast Asia", 
        wildlifeReserves: [wildlifeReserves.sumatraReserve], 
        researchGate: wildlifeReserves.sumatraReserve, 
        ecosystems: [ecosystems.montaneRainforest, ecosystems.peatland], 
        speciesRoles: [speciesRoles.terrestrialSeedDispersers, speciesRoles.terrestrialPollinators, speciesRoles.terrestrialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            femaleGroup: {
                name: "Maternal Family Group", 
                females: 1, 
                longevity: 40, 
                fertility: 30, 
                immunity: 25
            }, 
            solitaryMale: {
                males: 1, 
                longevity: 40, 
                fertility: 25, 
                immunity: 30
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Male dominance", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.maleOffspring, 
        matingSystem: matingSystem.polygynous, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 6, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 5, 
        maxFemalesBachelor: 6, 

        offspringPerMating: {min: 1, max: 1}, 
        preBirthMonths: 8.8, 
        interbirthMonths: 105, 
        juvenileYears: 10, 
        adultYears: 31, 
        elderlyYears: 17, 
        maturityAge: 10, 
        sterilityAge: "Death", 

        barrierStrength: 3, 
        barrierHeight: 3, 
        landArea: 780, 
        landPerAddAdult: 50, 
        shelterArea: 15, 
        shelterPerAddAdult: 15, 
        climbableArea: 120, 
        climbablePerAddAdult: 40, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 20, max: 100}, 
        grassRange: null, 
        grassShort: {min: 20, max: 100}, 
        sandRange: {min: 0, max: 20},  
        soilRange: {min: 10, max: 80}, 
        rockRange: {min: 0, max: 40}, 
        waterloggedRange: {min: 0, max: 10}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Leafy Greens and Vegetables", 
        foodGrade1Cost: 1248, 
        foodGrade1CostJuv: 624, 
        foodGrade2: "+ Nutritionally Complete Biscuits", 
        foodGrade2Cost: 1779, 
        foodGrade2CostJuv: 889.5, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.fixedRollerFeederLarge, foodEnrichment.forageBox, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.termiteMound, foodEnrichment.toolPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.curioBall, toyEnrichment.mirrorMobile, toyEnrichment.musicalKeyboard, toyEnrichment.rubberDuck, toyEnrichment.smallBall, toyEnrichment.smallIceBall], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: conservationTopics.strongAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.herbivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.deforestation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.mrsa, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 20, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Tool Puzzle Feeder", 
                value: 2, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2", 
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Fixed Roller Feeder - Large", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Rusty red fur and brown skin"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Red-orange fur and brown skin"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Red-brown fur and brown skin"
            }
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White fur and pink skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/734b8322/Orangutan_Sumatran_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: ["", "Great Hornbill", "", "", "Malayan Tapir", "", "", ""], 

        album: null, 

        notes: "Revealed on 2026/09/03 during feature focus and confirmed via the animal spotlight and its own special Zoopedia drop on 2026/09/10 (shortly after Zoopedia Bundle#12)."
    }, 

// --- DELUXE DLC ANIMALS ---

    // --- # 131 ---
    goldenEagle:{
        name: "Golden Eagle", 
        latin: "Aquila chrysaetos", 
        image: "/pz2/images/animals/goldenEagle.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNzUzYTM5MGEvRWFnbGVfR29sZGVuLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImUwNjYwZWJlLWNlNmItNDgwNS05M2QyLWNhZDk3YzlkYTJhNSJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/goldenEagle_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/753a390a/Eagle_Golden_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/753a390a/Eagle_Golden_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/753a390a/Eagle_Golden_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/golden-eagle", 
        wiki: "https://en.wikipedia.org/wiki/Golden_eagle", 
   
        class: "Aves", 
        order: "Accipitriformes", 
        family: "Accipitridae", 
        genus: "Aquila", 

        DLC: DLC.deluxe, 
        form: form.individual, 
        type: types.avian, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 5500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.africa, nativeRange.europe, nativeRange.asia, nativeRange.northAmerica], 
        biomes: [biomes.desert, biomes.grassland, biomes.temperate, biomes.taiga, biomes.tundra], 
        nativeRangeMap: "North America, Europe, Northern Africa, Asia", 
        wildlifeReserves:[wildlifeReserves.scottishHighlands, wildlifeReserves.swedenReserve, wildlifeReserves.polandReserve], 
        researchGate: wildlifeReserves.swedenReserve, 
        ecosystems: [ecosystems.lakeTemperate, ecosystems.lakeTaiga, ecosystems.lakeLoch], 
        speciesRoles: [speciesRoles.predators, speciesRoles.scavengers, speciesRoles.aerialForagers], 
        rolesRequired: null, 
        releaseGroups: {
            breedingPartners: {
                males: 1, 
                females: 1, 
                fertility: 20, 
                immunity: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.shy, 
        dominance: "Size and age dominates at feeding sites", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.allOffspring, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.difficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 1.6, 
        interbirthMonths: 12, 
        juvenileYears: 5, 
        adultYears: 11, 
        elderlyYears: 24, 
        maturityAge: 5, 
        sterilityAge: "Death", 

        barrierStrength: 2, 
        barrierHeight: 1, 
        landArea: 400, 
        landPerAddAdult: 200, 
        shelterArea: 10, 
        shelterPerAddAdult: 10, 
        flyableArea: 50, 
        flyablePerAddAdult: 50, 

        temperatureRange: {min: -30, max: 30}, 
        plantCoverage: {min: 10, max: 50}, 
        grassRange: {min: 0, max: 30}, 
        sandRange: {min: 20, max: 100}, 
        soilRange: {min: 20, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Meat", 
        foodGrade1Cost: 775, 
        foodGrade1CostJuv: 387.5, 
        foodGrade2: "+ Small Carcasses", 
        foodGrade2Cost: 1096, 
        foodGrade2CostJuv: 548, 

        feeders: [feeders.foodTray, feeders.groundWaterFountain], 
        shelters: [shelters.cupNestLarge, shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.bambooFeeder, foodEnrichment.blockofFrozenFish, foodEnrichment.perchFeeder, foodEnrichment.ribbedFeeder], 
        toyEnrichment: [toyEnrichment.mirrorMobile, toyEnrichment.perch01, toyEnrichment.perch02, toyEnrichment.rubberSnake, toyEnrichment.shreddingPerch], 
        animalTalk: conservationTopics.livesofBirdsTalk, 
        evolutionTopic: conservationTopics.birdEvolution, 
        animalTypesTopic: conservationTopics.flyingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.climateChange, conservationTopics.wildlifePoisoning], 
        ambience: conservationTopics.mountainEcosystemAmbience, 
        diseases: [diseases.aspergillosis, diseases.avianHerpesvirus, diseases.avianInfluenza, diseases.avianTuberculosis, diseases.avipoxvirus, diseases.candidiasis, diseases.featherLice, diseases.mareksDisease, diseases.nematodiasis, diseases.newcastleDisease, diseases.salmonellosis, diseases.usutuVirus, diseases.westNileVirus], 

        cohabitation: false, 
        releasable: true, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: true, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: true, 
        brooding: true, 
        nestbound: true, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: true, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Rocks", 
                value: 10, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Cup Nest - Large", 
                value: 3, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Dark brown feathers, golden head"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28 - the poster bird of the Deluxe Edition, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 132 ---
    goldenLionTamarin:{
        name: "Golden Lion Tamarin", 
        latin: "Leontopithecus rosalia", 
        image: "/pz2/images/animals/goldenLionTamarin.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvYzg5Mzg1N2MvTW9ua2V5X0dvbGRlbkxpb25UYW1hcmluLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImZkMzk2NDFmLTM5MTItNDgzOS04MDZkLTg3N2VkZjI2ZWQ1NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/goldenLionTamarin_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c893857c/Monkey_GoldenLionTamarin_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c893857c/Monkey_GoldenLionTamarin_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/c893857c/Monkey_GoldenLionTamarin_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/golden-lion-tamarin", 
        wiki: "https://en.wikipedia.org/wiki/Golden_lion_tamarin", 
   
        class: "Mammalia", 
        order: "Primates", 
        family: "Callitrichidae", 
        genus: "Leontopithecus", 

        DLC: DLC.deluxe, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.habitatClimbProof, enclosureTypes.habitatRoofed], 
        cohabitationOptions: cohabitationOptions.nonPredatory, 
        conservation: conservation.endangered, 
  
        maxAnimalAppeal: 2500, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.southAmerica], 
        biomes: [biomes.tropical], 
        nativeRangeMap: "South America", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Family Group", 
                males: 3, 
                females: 3, 
                longevity: 20, 
                immunity: 15
            }, 
            breedingPartners: {
                name: "Mating Pair", 
                males: 1, 
                females: 1, 
                longevity: 20, 
                fertility: 15, 
                geneticDiversity: 50
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "Regulated by dominant breeding pair", 
        socialGroup: socialGroup.troop, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.monogamous, 
        matingSeason: [matingSeason.autumn, matingSeason.winter], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 2, 
        groupMixedMax: 8, 
        maxMalesMixed: 7, 
        maxMalesBachelor: 3, 
        maxFemalesMixed: 7, 
        maxFemalesBachelor: 3, 

        offspringPerMating: {min: 1, max: 3}, 
        preBirthMonths: 4.3, 
        interbirthMonths: 8, 
        juvenileYears: 3, 
        adultYears: 6, 
        elderlyYears: 11, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        barrierStrength: 1, 
        barrierHeight: 3, 
        landArea: 55, 
        landPerAddAdult: 15, 
        shelterArea: 2, 
        shelterPerAddAdult: 2, 
        climbableArea: 15, 
        climbablePerAddAdult: 5, 

        temperatureRange: {min: 18, max: 33}, 
        plantCoverage: {min: 40, max: 100}, 
        grassRange: null, 
        grassShort: {min: 0, max: 40}, 
        sandRange: {min: 0, max: 10}, 
        soilRange: {min: 30, max: 90}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Nutritionally Complete Biscuits", 
        foodGrade1Cost: 317, 
        foodGrade1CostJuv: 158.5, 
        foodGrade2: "+ Fruit", 
        foodGrade2Cost: 439, 
        foodGrade2CostJuv: 219.5, 

        feeders: [feeders.arborealFeedingPlatform, feeders.groundWaterFountain], 
        shelters: [shelters.habitatBedding, shelters.habitatBeddingLeaves], 
        foodEnrichment: [foodEnrichment.forageBox, foodEnrichment.fruitSpikeTree, foodEnrichment.melonFeeder, foodEnrichment.suspendedForager, foodEnrichment.suspendedPuzzleFeeder], 
        toyEnrichment: [toyEnrichment.cardboardBox, toyEnrichment.musicalKeyboard, toyEnrichment.tennisBall, toyEnrichment.suspendedPerch], 
        animalTalk: conservationTopics.theAnimalKingdomTalk, 
        evolutionTopic: conservationTopics.mammalEvolution, 
        animalTypesTopic: null, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.geneticBottlenecks, conservationTopics.speciesReintroduction, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.rainforestEcosystemAmbience, 
        diseases: [diseases.avianInfluenza, diseases.bordetellosis, diseases.botulismToxicosis, diseases.campylobacteriosis, diseases.cowpoxVirus, diseases.glanders, diseases.hepatitisA, diseases.listeriosis, diseases.mpox, diseases.qFever, diseases.rotavirus, diseases.salmonellosis, diseases.simianHaemorrhagicFever, diseases.tetanus, diseases.tularemia], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: true, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: false, 
        pregnancy: true, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: true, 
        canClimb: true, 
        canFly: false, 
        canWade: false, 
        canSwim: false, 
        canDive: false, 

        thrivingRequirements: {
            req1: {
                requirement: "Climbable", 
                value: 10, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Suspended Forager", 
                value: 3, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Native Plants", 
                value: 50, 
                valueType: "%"
            }, 
            req5: {
                requirement: "Shelter Space", 
                value: 50, 
                valueType: "m²"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Cream and red fur and mane"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Ring-Tailed Lemur", "Toco Toucan"], 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 133 ---
    greatHammerhead:{
        name: "Great Hammerhead", 
        latin: "Sphyrna mokarran", 
        image: "/pz2/images/animals/greatHammerhead.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNmIzMDUwMDcvU2hhcmtfR3JlYXRIYW1tZXJoZWFkLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImZkMzk2NDFmLTM5MTItNDgzOS04MDZkLTg3N2VkZjI2ZWQ1NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/greatHammerhead_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6b305007/Shark_GreatHammerhead_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6b305007/Shark_GreatHammerhead_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6b305007/Shark_GreatHammerhead_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/great-hammerhead", 
        wiki: "https://en.wikipedia.org/wiki/Great_hammerhead", 
   
        class: "Chondrichthyes", 
        order: "Carcharhiniformes", 
        family: "Sphyrnidae", 
        genus: "Sphyrna", 

        DLC: DLC.deluxe, 
        form: form.individual, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 7000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.atlanticOcean, nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.openSea, biomes.reef], 
        nativeRangeMap: "Worldwide tropical and warm temperate oceans", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            solitaryMale: {
                males: 1, 
                longevity: 30, 
                fertility: 25, 
                immunity: 40
            }, 
            solitaryFemale: {
                females: 1, 
                longevity: 30, 
                fertility: 40, 
                immunity: 25
            }
        }, 

        temperament: temperament.confident, 
        dominance: "Larger sharks may attack, kill and eat smaller individuals", 
        socialGroup: socialGroup.group, 
        offspringDispersal: offspringDispersal.none, 
        matingSystem: matingSystem.promiscuous, 
        matingSeason: [matingSeason.spring, matingSeason.summer], 
        reproductionDifficulty: reproductionDifficulty.veryDifficult, 

        groupSizeMin: 1, 
        groupMixedMax: 2, 
        maxMalesMixed: 1, 
        maxMalesBachelor: 1, 
        maxFemalesMixed: 1, 
        maxFemalesBachelor: 1, 

        offspringPerMating: {min: 1, max: 6}, 
        preBirthMonths: 11, 
        interbirthMonths: 13, 
        juvenileYears: 15, 
        adultYears: 17, 
        elderlyYears: 12, 
        maturityAge: 15, 
        sterilityAge: "Death", 

        barrierStrength: 3, 
        barrierHeight: 1, 
        deepWaterArea: 960, 
        deepWaterPerAddAdult: 240, 
        diveDepth: 3, 

        temperatureRange: {min: 20, max: 28}, 
        plantCoverage: {min: 0, max: 70}, 
        grassRange: null, 
        sandRange: {min: 20, max: 100}, 
        soilRange: {min: 0, max: 100}, 
        rockRange: {min: 0, max: 20}, 
        waterloggedRange: {min: 0, max: 0}, 
        snowRange: {min: 0, max: 0}, 

        foodGrade1: "Whole Fish", 
        foodGrade1Cost: 1064, 
        foodGrade1CostJuv: 532, 
        foodGrade2: "+ Squid", 
        foodGrade2Cost: 1526, 
        foodGrade2CostJuv: 763, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFish], 
        foodEnrichment: [foodEnrichment.suspendedBait], 
        toyEnrichment: [toyEnrichment.bloodScentMarker, toyEnrichment.submarineBuoy, toyEnrichment.bubbleBlowerAirstone, toyEnrichment.latticeBall, toyEnrichment.waterHoop], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.sharkandRayEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.nocturnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.overexploitation], 
        ambience: conservationTopics.oceanEcosystemAmbience, 
        diseases: [diseases.amoebiasis, diseases.furunculosis, diseases.fusariosis, diseases.isopodiasis, diseases.nematodiasis, diseases.piscineMycobacteriosis, diseases.salmonellosis, diseases.streptococcosis, diseases.velvetDisease, diseases.vibriosis, diseases.viralErythrocyticNecrosis, diseases.whiteSpotDisease], 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        thrivingRequirements: {
            req1: {
                requirement: "Blood Scent Marker", 
                value: 2, 
                valueType: "Objects"
            }, 
            req2: {
                requirement: "Rocks", 
                value: 5, 
                valueType: "Objects"
            }, 
            req3: {
                requirement: "Food Grade 2"
            }, 
            req4: {
                requirement: "Aquatic Feeder - Fish", 
                value: 2, 
                valueType: "Objects"
            }, 
            req5: {
                requirement: "Suspended Bait", 
                value: 2, 
                valueType: "Objects"
            }
        }, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Brown-grey skin"
            }, 
            standardLight: {
                name: "Standard", 
                description: "Light grey skin"
            }, 
            standardDark: {
                name: "Standard", 
                description: "Dark grey skin"
            }, 
        }, 

        colourmorphs: {
            albino: {
                name: "Albino", 
                description: "Albino: White skin", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/6b305007/Shark_GreatHammerhead_headshot_Albino.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28 - the poster aquarium species of the Deluxe Edition, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 134 ---
    longfinBatfish:{
        name: "Longfin Batfish", 
        latin: "Platax pinnatus", 
        image: "/pz2/images/animals/longfinBatfish.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjM5NjgwZjAvQmF0ZmlzaF9Mb25nZmluLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImZkMzk2NDFmLTM5MTItNDgzOS04MDZkLTg3N2VkZjI2ZWQ1NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/longfinBatfish_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/639680f0/Batfish_Longfin_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/639680f0/Batfish_Longfin_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/639680f0/Batfish_Longfin_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/longfin-batfish", 
        wiki: "https://en.wikipedia.org/wiki/Platax_pinnatus", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Ephippidae", 
        genus: "Platax", 

        DLC: DLC.deluxe, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat], 
        enclosureTypes: [enclosureTypes.aquarium], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Western Pacific coasts and reefs", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 40
            }
        }, 

        temperament: temperament.neutral, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveAquarium: {min: 15, max: 30}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        preBirthMonths: 0.1, 
        interbirthMonths: 3, 
        juvenileYears: 3, 
        adultYears: 17, 
        elderlyYears: 15, 
        maturityAge: 3, 
        sterilityAge: "Death", 

        deepWaterArea: 100, 
        deepWaterPerAddAdult: 30, 

        temperatureRange: {min: 22, max: 28}, 
        plantCoverage: {min: 20, max: 60}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 125, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 172, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.omnivoreDiet, 
        conservationThreats: [conservationTopics.climateChange, conservationTopics.overexploitation, conservationTopics.poachingAndTheExoticPetTrade], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Silver with black vertical band and black-rimmed yellow fins"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Blue and Gold Fusilier", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 135 ---
    blueAndGoldFusilier:{
        name: "Blue and Gold Fusilier", 
        latin: "Caesio teres", 
        image: "/pz2/images/animals/blueAndGoldFusilier.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvNjhiNzgzZTMvRnVzaWxpZXJfQmx1ZUFuZEdvbGQuanBnIiwiZWRpdHMiOnsid2VicCI6eyJxdWFsaXR5Ijo4NX0sInRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MTkyMCwiZml0IjoiY29udGFpbiJ9LCJ2ZXJzaW9uIjoiZmQzOTY0MWYtMzkxMi00ODM5LTgwNmQtODc3ZWRmMjZlZDU0In19", 
        headshot: "/pz2/images/animal_headshots/blueAndGoldFusilier_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/68b783e3/Fusilier_BlueAndGold_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/68b783e3/Fusilier_BlueAndGold_map.png", 
        illustration: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/68b783e3/Fusilier_BlueAndGold_illustration.jpg", 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/blue-and-gold-fusilier", 
        wiki: "https://en.wikipedia.org/wiki/Caesio_teres", 
   
        class: "Actinopterygii", 
        order: "Acanthuriformes", 
        family: "Lutjanidae", 
        genus: "Caesio", 

        DLC: DLC.deluxe, 
        form: form.collective, 
        type: types.aquatic, 
        enclosure: [enclosures.habitat, enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.aquarium, enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.aquaticFull, exhibitTerrain.aquaticHalf, exhibitTerrain.aquaticQuarter], 
        cohabitationOptions: cohabitationOptions.selectSpecies, 
        conservation: conservation.leastConcern, 
  
        maxAnimalAppeal: 1000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.indianOcean, nativeRange.pacificOcean], 
        biomes: [biomes.reef], 
        nativeRangeMap: "Indo-Pacific reefs", 
        wildlifeReserves: null, 
        researchGate: null, 
        ecosystems: null, 
        speciesRoles: null, 
        rolesRequired: null, 
        releaseGroups: {
            mixedGroup: {
                name: "Mixed Shoal", 
                animals: 1, 
                shoalHealth: 35
            }
        }, 


        temperament: temperament.confident, 
        dominance: "None", 
        socialGroup: socialGroup.shoal, 
        collectiveExhibit: {min: 1, max: 20}, 
        collectiveAquarium: {min: 40, max: 60}, 
        matingSeason: [matingSeason.aseasonal], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 4, 

        preBirthMonths: 0.1, 
        interbirthMonths: 3, 
        juvenileYears: 1, 
        adultYears: 12, 
        elderlyYears: 14, 
        maturityAge: 1.5, 
        sterilityAge: "Death", 

        deepWaterArea: 50, 
        deepWaterPerAddAdult: 15, 

        temperatureRange: {min: 21, max: 31}, 
        plantCoverage: {min: 10, max: 40}, 

        foodGrade1: "Copepods", 
        foodGrade1Cost: 125, 
        foodGrade2: "+ Algae Pellets", 
        foodGrade2Cost: 173, 

        salinity: [salinity.saltwater], 
        feeders: [feeders.aquaticFeederFlakes], 
        animalTalk: conservationTopics.underwaterLifeTalk, 
        evolutionTopic: conservationTopics.rayfinnedFishEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.diurnalBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.habitatLoss, conservationTopics.overexploitation, conservationTopics.ecologicalRestoration], 
        ambience: conservationTopics.reefEcosystemAmbience, 

        cohabitation: true, 
        releasable: false, 
        guestsEnter: false, 
        burrower: false, 
        nestingSites: false, 
        groupDivision: true, 
        spawning: false, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: false, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: false, 
        canSwim: true, 
        canDive: true, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Blue body with yellow back and tail"
            }
        }, 

        colourmorphs: null, 

        thrivingRelationships: null, 
        neutralRelationships: ["Blackspotted Puffer", "Blacktip Reef Shark", "Bluespine Unicornfish", "", "Clown Triggerfish", "Dolphinfish", "", "Golden Trevally", "Great Hammerhead", "Hawksbill Turtle", "Humphead Wrasse", "", "Indo-Pacific Leopard Shark", "Indo-Pacific Sergeant", "", "Longfin Batfish", "Ocean Sunfish", "Ocellated Eagle Ray", "Pacific Bluefin Tuna", "Pacific Sardine", "Palette Surgeonfish", "Red Lionfish", "Sailfin Snapper", "", "Schooling Bannerfish", "", "Yellow Tang"], 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#1 from 2026/06/23."
    }, 
    // --- # 136 ---
    axolotl:{
        name: "Axolotl", 
        latin: "Ambystoma mexicanum", 
        image: "/pz2/images/animals/axolotl.webp", 
        imageURL: "https://image-service.zaonce.net/eyJidWNrZXQiOiJmcm9udGllci1wbGF0Zm9ybS1ob3N0aW5nIiwia2V5Ijoid2Vic2l0ZXMvcGxhbmV0LXpvby0yL2FuaW1hbHMvZDc1ZjgwYTkvU2FsYW1hbmRlcl9BeG9sb3RsLmpwZyIsImVkaXRzIjp7IndlYnAiOnsicXVhbGl0eSI6ODV9LCJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjE5MjAsImZpdCI6ImNvbnRhaW4ifSwidmVyc2lvbiI6ImZkMzk2NDFmLTM5MTItNDgzOS04MDZkLTg3N2VkZjI2ZWQ1NCJ9fQ==", 
        headshot: "/pz2/images/animal_headshots/axolotl_headshot.png", 
        headshotURL: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot.png", 
        map: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_map.png", 
        illustration: null, 
        zoopedia: "https://www.planetzoogame.com/2/zoopedia/axolotl", 
        wiki: "https://en.wikipedia.org/wiki/Axolotl", 
   
        class: "Amphibia", 
        order: "Urodela", 
        family: "Ambystomatidae", 
        genus: "Ambystoma", 

        DLC: DLC.deluxe, 
        form: form.individual, 
        type: types.terrestrial, 
        enclosure: [enclosures.exhibit], 
        enclosureTypes: [enclosureTypes.exhibitBoxAngledLarge, enclosureTypes.exhibitCylinderLarge, enclosureTypes.exhibitBoxLarge, enclosureTypes.exhibitCylinderSmall, enclosureTypes.exhibitBoxSmall], 
        exhibitTerrain: [exhibitTerrain.semiaquatic], 
        cohabitationOptions: cohabitationOptions.none, 
        conservation: conservation.criticallyEndangered, 
  
        maxAnimalAppeal: 3000, 
        careerAccreditation: 1, 
        franchiseAccreditation: 1, 

        nativeRange: [nativeRange.northAmerica], 
        biomes: [biomes.lakesRivers], 
        nativeRangeMap: "North America", 

        dominance: "None", 
        socialGroup: null, 
        matingSeason: [matingSeason.spring], 
        reproductionDifficulty: reproductionDifficulty.easy, 

        groupSizeMin: 1, 
        groupMixedMax: 5, 

        offspringPerMating: {min: 2, max: 3}, 
        preBirthMonths: 0.5, 
        interbirthMonths: 12, 
        juvenileYears: 1, 
        adultYears: 5, 
        elderlyYears: 15, 
        maturityAge: 1, 
        sterilityAge: "Death", 

        temperatureRange: {min: 15, max: 20}, 
        humidityRange: {min: 80, max: 90}, 

        foodGrade1: null, 
        foodGrade1Cost: 225, 
        foodGrade1CostJuv: null, 

        animalTalk: conservationTopics.herpetologyTalk, 
        evolutionTopic: conservationTopics.amphibianEvolution, 
        animalTypesTopic: conservationTopics.swimmingAnimals, 
        activityPattern: conservationTopics.cathemeralBehaviour, 
        animalDiet: conservationTopics.carnivoreDiet, 
        conservationThreats: [conservationTopics.pollution, conservationTopics.habitatLoss, conservationTopics.ecologicalRestoration, conservationTopics.amphibianExtinctionCrisis], 
        ambience: conservationTopics.freshwaterEcosystemAmbience, 

        releasable: false, 
        guestsEnter: false, 
        nestingSites: false, 
        groupDivision: false, 
        spawning: true, 
        pregnancy: false, 
        eggLaying: false, 
        brooding: false, 
        nestbound: false, 
        canMoveOnLand: true, 
        canJump: false, 
        canClimb: false, 
        canFly: false, 
        canWade: true, 
        canSwim: true, 
        canDive: false, 

        standardCoat: {
            standard: {
                name: "Standard", 
                description: "Muddy brown marbled body and gills"
            }
        }, 

        colourmorphs: {
            melanistic: {
                name: "Melanistic", 
                description: "Melanistic: Black body and gills", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot_Albino.png"
            }, 
            leucistic: {
                name: "Leucistic", 
                description: "Leucistic: Pink body and red gills", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot_Erythristic.png"
            }, 
            albino: {
                name: "Albino", 
                description: "Albino: Pink body, red gills and red eyes", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot_Leucistic.png"
            }, 
            xanthic: {
                name: "Xanthic", 
                description: "Xanthic: Yellow body and red gills", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot_Melanistic.png"
            }, 
            partLeucistic: {
                name: "Part Leucistic", 
                description: "Speckled: Black mottled body with red gills", 
                icon: "https://hosting.zaonce.net/websites/planet-zoo-2/animals/d75f80a9/Salamander_Axolotl_headshot_Axanthic.png"
            }
        }, 

        thrivingRelationships: null, 
        neutralRelationships: null, 

        album: null, 

        notes: "Confirmed in the PZ2 trailer on 2026/05/28, was part of Zoopedia Bundle#1 from 2026/06/23."
    }

// --- PLACEHOLDER DLC ANIMALS -

};

export {animals};