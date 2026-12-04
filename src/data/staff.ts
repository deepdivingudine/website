


export interface CertificationModel {
    year?: number;
    name: string;
    react?: boolean;
}

export interface StaffModel {
    fullName: string;
    title: string;
    profileImage: string;
    proId: string;
    certifications: CertificationModel[],
    badges: Array<{url: string, alt: string}>
}

const instructors: StaffModel[] = [
    {
        fullName: 'Letizia Mitri',
        title: 'Istruttore',
        profileImage: '/staff/mitri.png',
        proId: '75297',
        certifications: [
            { year: 2014, name: 'Divemaster PADI' },
            { year: 2016, name: 'Open Water Instructor SSI' },
            { year: 2016, name: 'Stress & Rescue Instructor SSI' },
            { year: 2016, name: 'Dive Guide Instructor SSI' },
            { year: 2016, name: 'Perfect buoyancy Instructor SSI' },
            { year: 2017, name: 'Marine Ecology Instructor SSI' },
            { year: 2018, name: 'Foundational Instructor UTD' },
            { year: 2020, name: 'Tech 2 Diver UTD' },
        ],
        badges: [
            { url: '/uploads/gold-diver_1.webp', alt: 'Gold Diver' },
            { url: '/uploads/published/400.jpg', alt: 'Gold Diver' },
        ],
    },
    {
        fullName: 'Michela Paulitti',
        title: 'Istruttore',
        profileImage: '/staff/paulitti.webp',
        proId: '81933',
        certifications: [
            { year: 2017, name: 'Dive Guide SSI' },
            { year: 2018, name: 'Dive Master SSI' },
            { year: 2018, name: 'Extended Range Diving SSI' },
            { year: 2018, name: 'Snorkeling Instructor SSI' },
            { year: 2018, name: 'Assistant Instructor SSI' },
            { year: 2018, name: 'Scuba Ranger Instructor SSI' },
            { year: 2018, name: 'Open Water Instructor SSI' },
            { year: 2020, name: 'Advanced Open Water Instructor' },
            { year: 2024, name: 'Dive Master Instructor' },
            { name: 'React Right Instructor SSI (FA, CPR, AED, O2)', react: true },
        ],
        badges: [
            { url: '/uploads/silver-instructor_orig.webp', alt: 'Silver Instructor' },
            { url: '/uploads/gold-diver_orig.webp', alt: 'Gold Diver' },
        ],
    },
    {
        fullName: "Giandavide D'Andreis",
        title: 'Istruttore',
        profileImage: '/staff/dandreis.webp',
        proId: '71842',
        certifications: [
            { year: 2008, name: 'Istruttore di 1° grado FIPSAS/CMAS' },
            { year: 2008, name: 'Istruttore Nitrox FIPSAS/CMAS' },
            { year: 2015, name: 'Open Water Instructor SSI' },
            { year: 2015, name: 'Istruttore Stress & Rescue SSI' },
            { year: 2015, name: 'Istruttore Nitrox Level II SSI' },
            { year: 2016, name: 'Istruttore Dive Guide SSI' },
            { year: 2016, name: 'Istruttore Science of Diving SSI' },
            { year: 2017, name: 'Marine Ecology Instructor SSI' },
            { year: 2017, name: 'Advanced Open Water Instructor SSI' },
            { year: 2019, name: 'Basic Freediving Instructor SSI' },
            { year: 2022, name: 'Dive Master Instructor' },
        ],
        badges: [
            { url: '/uploads/gold-instructor_orig.webp', alt: 'Gold Instructor' },
            { url: '/uploads/gold-diver_orig.webp', alt: 'Gold Diver' },
        ],
    },
    {
        fullName: 'Marco De Zanchi',
        title: 'Istruttore',
        profileImage: '/staff/de-zanchi.webp',
        proId: '115890',
        certifications: [
            { year: 2024, name: 'Dive Master SSI' },
            { year: 2024, name: 'Snorkeling Instructor SSI' },
            { year: 2024, name: 'Assistant Instructor' },
            { year: 2024, name: 'Open Water Instructor SSI' },
            { year: 2024, name: 'Marine Ecology Instructor SSI' },
        ],
        badges: [
            { url: '/uploads/century-diver_orig.webp', alt: 'Century Diver' },
        ],
    },
];

const divemasters: StaffModel[] = [
    // {
    //     fullName: 'Simone Chiappai',
    //     title: 'Dive Master',
    //     profileImage: '/staff/chiappai.webp',
    //     proId: '104607',
    //     certifications: [
    //         { year: 2013, name: 'Sommozzatore di 3° grado FIPSAS/CMAS' },
    //         { year: 2022, name: 'Dive Master SSI' },
    //         { year: 2022, name: 'Snorkeling Instructor SSI' },
    //         { year: 2022, name: 'Training Specialist Marine Ecology SSI' },
    //     ],
    //     badges: [
    //         { url: '/uploads/bronze-diver_orig.webp', alt: 'Bronze Diver' },
    //     ],
    // },
    {
        fullName: 'Enrico Giacomazzi',
        title: 'Dive Master',
        profileImage: '/staff/giacomazzi.webp',
        proId: '131672',
        certifications: [
            { year: 2026, name: 'Dive Master SSI' },
            { year: 2026, name: 'Snorkeling Instructor SSI' },
            // { year: 2022, name: 'Training Specialist Marine Ecology SSI' },
        ],
        badges: [
            { url: '/uploads/century-diver_orig.webp', alt: 'Century Diver' },
        ],
    },
    {
        fullName: 'Michele Agliata',
        title: 'Dive Master',
        profileImage: '/staff/agliata.webp',
        proId: '131680',
        certifications: [
            { year: 2026, name: 'Dive Master SSI' },
            { year: 2026, name: 'Snorkeling Instructor SSI' },
            // { year: 2022, name: 'Training Specialist Marine Ecology SSI' },
        ],
        badges: [],
    }
];



export const staff: Record<'instructors' | 'divemasters', StaffModel[]> = {
    instructors,
    divemasters
}
