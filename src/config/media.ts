// src/config/media.ts

// 1. Déclaration des deux bases distinctes avec leurs versions respectives
const CLOUDINARY_VIDEO_BASE = "https://res.cloudinary.com/dtlhwfewd/video/upload/v1780316584";
const CLOUDINARY_IMAGE_BASE = "https://res.cloudinary.com/dtlhwfewd/image/upload/v1780310058";

// 2. Helpers dynamiques et ultra-propres
const getVideoUrl = (publicId: string) => 
  `${CLOUDINARY_VIDEO_BASE}/${publicId}.mp4`;

const getImageUrl = (publicId: string, ext: "jpg" | "png" = "jpg") => 
  `${CLOUDINARY_IMAGE_BASE}/${publicId}.${ext}`;


// 3. Centralisation complète de tes médias
export const ACADEMY_MEDIA = {
  videos: {
    welcome:         getVideoUrl("welcome_pwt83m"),
    welcome2:        getVideoUrl("welcome2_n39vqk"),
    welcome3:        getVideoUrl("welcome3_ljhdu5"),
    welcome3_alt:    getVideoUrl("welcome3_hr1o1j"),
    presentation:    getVideoUrl("presentation_ofpitc"),
    presentation2:   getVideoUrl("presentation2_wiolyx"),
    
    nurserySection:  getVideoUrl("nursery_section_wdqk5v"),
    primarySection:  getVideoUrl("primary_section_dxq9eh"),
    activity:        getVideoUrl("activity_i5vhhl"),
    goal:            getVideoUrl("be-bright_goal_jlxuiu"),
    
    firstFloor:      getVideoUrl("first_floor_vyatli"),
    class2:          getVideoUrl("class2_chthfs"),
    classCantine:    getVideoUrl("class_quantine_txhrrp"),
    playground:      getVideoUrl("playground_pnk75e"),
    playground2:     getVideoUrl("playground2_adtlii"),
    
    maconnery:       getVideoUrl("maconnery_et20ux"),
    localisation:    getVideoUrl("localisation_wt1vsy"),
    desc1:           getVideoUrl("desc1_ki8m7v"),
    desc2:           getVideoUrl("desc2_xdbojp"),
  },
  
  images: {
    // Membres du Staff Be Bright Academy
    staff: {
      bbba:            getImageUrl("BBBA_zxaebw"),
      grade1:          getImageUrl("grade_1_wxxtpk"),
      grade4:          getImageUrl("grade_4_v7pi6s"),
      coordinator:     getImageUrl("coordinator_ify6ly"),
      kindergarten:    getImageUrl("kindergarten_zv8p98"),
      grade3Needlework: getImageUrl("grade_three_needlework_ssexnu"),
      pedagogicCoach:  getImageUrl("Pedagogic__coach_iaa3bq"),
      grade6:          getImageUrl("grade_6_q8nfy8"),
      ictTeacher:      getImageUrl("ICT_teacher_ubm4qv"),
      secretary:        getImageUrl("Secretary_r8rkbb"),
    },

    // Salles d'apprentissage, Technologie & Ateliers
    music:           getImageUrl("music_vgdyu2"),
    music2:          getImageUrl("music2_o5xsbi"),
    music3:          getImageUrl("music3_bz3oz2"),
    computerClass:   getImageUrl("computer_class_quoisk"),
    techLearning:    getImageUrl("techlearning_yclqah"),
    library:         getImageUrl("library_avpc5w"),
    mediaTech:       getImageUrl("mediatech_l3tcau"), // Nouvelle image !
    
    // Salles de classe & Vie à l'école
    class:           getImageUrl("class_eheiq2"),
    class0:          getImageUrl("class0_mlzumi"), // Nouvelle image !
    class3:          getImageUrl("class3_ycdrkw"),
    class4:          getImageUrl("class4_dfkw3e"),
    class5:          getImageUrl("class5_h0thwa"),
    class6:          getImageUrl("class6_djj1tn"), // Nouvelle image !
    classWithStudent:getImageUrl("classwithstudent_fcu9pj"),
    
    // Corps enseignant & Récompenses
    teacher:         getImageUrl("teacher_qpstt6"),
    teacher2:        getImageUrl("teacher2_nkjx8d"),
    diploma:         getImageUrl("diploma_ypzird"),
    
    // Extérieurs, Infrastructures & Bâtiments
    outView:         getImageUrl("outview_hvprch"),
    buildings:       getImageUrl("buildings_ctzdjf"), // Nouvelle image !
    playground3:     getImageUrl("playgroun3_avud6p"),
    play:            getImageUrl("play_fccadb"),       // Nouvelle image !
    
    // Commodités & Divers
    toilet:          getImageUrl("toilet_gaynqx"),
    toilet2:         getImageUrl("toilet2_roygxf"),   // Nouvelle image !
    stylish:         getImageUrl("stylish_akyaqx"),
    journey:         getImageUrl("journey_zcdkf0"),   // Nouvelle image !
  }
};