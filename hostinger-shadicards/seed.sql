-- Shadi Cards Online Portal — UTF-8mb4 Clean Seed Data (Web-Only Responsive Cards)
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

USE `shadicards`;

-- Remove any legacy video_url coupling on existing cards
UPDATE `cards` SET `video_url` = NULL WHERE `video_url` IS NOT NULL;

INSERT INTO `cards` (
  `slug`, `client_pin`, `pin_hash`, `religion`, `card_template`,
  `couple_title`, `groom_name`, `bride_name`, `wedding_date`,
  `primary_venue`, `config_json`, `video_url`, `music_url`
)
VALUES
(
  'aarav-weds-ananya',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'hindu',
  'hindu-royal',
  'Aarav & Ananya',
  'Aarav',
  'Ananya',
  '12 December 2026',
  'Rajwada Heritage Palace, Udaipur',
  '{"auspiciousHeader":"॥ शुभविवाह ॥","invocationShloka":"वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥","openingSubtitle":"With the Divine Blessings of Lord Ganesha","hostLine":"Smt. Meera & Shri Rajesh Sharma cordially invite your gracious presence at the auspicious wedding of","groomName":"Aarav","brideName":"Ananya","joinWord":"weds","groomParents":"Son of Smt. Meera & Shri Rajesh Sharma","brideParents":"Daughter of Smt. Kavita & Shri Vikram Verma","weddingDate":"12 December 2026","weddingDay":"Saturday","weddingTime":"07:00 PM Onwards","primaryVenue":"Rajwada Heritage Palace","primaryCity":"Udaipur, Rajasthan","mapQuery":"Taj Lake Palace Udaipur","couplePhoto":"samples/couple-sample.png","closingQuote":"दो दिलों का मधुर मिलन, सप्तपदी के पावन बंधन में। We cannot wait to celebrate with you!","rsvpTitle":"स्नेहीजन • Family Hosts","rsvpNames":["Rajesh & Meera Sharma","Vikram & Kavita Verma","Aarav''s Uncles & Aunts"],"functions":[{"name":"Shri Ganesh Pujan","date":"10 Dec 2026","time":"11:00 AM","venue":"Sharma Courtyard, Udaipur","dressCode":"Traditional Yellow & Ivory"},{"name":"Marigold Haldi","date":"11 Dec 2026","time":"01:00 PM","venue":"Lotus Fountain Lawn","dressCode":"Sunshine Yellow & Floral"},{"name":"Royal Sangeet Gala","date":"11 Dec 2026","time":"07:30 PM","venue":"Sheesh Mahal Darbar Hall","dressCode":"Indo-Western Glam"},{"name":"Shubh Vivah & Pheras","date":"12 Dec 2026","time":"07:00 PM","venue":"Rajwada Heritage Palace","dressCode":"Regal Heritage Ethnic"}]}',
  NULL,
  'assets/music/royal-shehnai.m4a'
),
(
  'rohan-weds-meera',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'hindu',
  'hindu-crimson',
  'Rohan & Meera',
  'Rohan',
  'Meera',
  '14 December 2026',
  'Rambagh Grand Courtyard, Jaipur',
  '{"auspiciousHeader":"॥ शुभ परिणयोत्सव ॥","invocationShloka":"मंगलम भगवान विष्णुः मंगलम गरुड़ध्वजः ।\nमंगलम पुण्डरीकाक्षः मंगलाय तनो हरिः ॥","openingSubtitle":"With the Blessings of Our Ancestors","hostLine":"Smt. Sunita & Shri Arvind Rathore request your joyful company at the royal wedding of","groomName":"Rohan","brideName":"Meera","joinWord":"&","groomParents":"Son of Smt. Sunita & Shri Arvind Rathore","brideParents":"Daughter of Smt. Rekha & Shri Mahendra Singhania","weddingDate":"14 December 2026","weddingDay":"Monday","weddingTime":"07:30 PM Onwards","primaryVenue":"Rambagh Grand Courtyard","primaryCity":"Jaipur, Rajasthan","mapQuery":"Rambagh Palace Jaipur","couplePhoto":"samples/couple-sample.png","closingQuote":"सप्तपदी के सात वचनों संग जीवन भर का साथ। Join us for an evening of music, silk, and celebration.","rsvpTitle":"स्वागतोत्सुक • Hosts","rsvpNames":["Rathore Family, Jaipur","Singhania Family, Jodhpur"],"functions":[{"name":"Mehndi Mandap","date":"12 Dec 2026","time":"03:00 PM","venue":"Kesar Bagh Verandah","dressCode":"Emerald & Mehndi Hues"},{"name":"Sangeet Mehfil","date":"13 Dec 2026","time":"08:00 PM","venue":"Diwan-e-Khas Hall","dressCode":"Velvet Maroon & Gold"},{"name":"Baarat & Panigrahan","date":"14 Dec 2026","time":"07:30 PM","venue":"Rambagh Grand Courtyard","dressCode":"Royal Crimson & Bandhani"}]}',
  NULL,
  'assets/music/mandap-serenade.m4a'
),
(
  'kabir-weds-tara',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'hindu',
  'pastel-garden',
  'Kabir & Tara',
  'Kabir',
  'Tara',
  '20 December 2026',
  'Villa Camellia Botanical Gardens, Bengaluru',
  '{"auspiciousHeader":"॥ प्रेमः सनातनः ॥","invocationShloka":"यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः ।\nप्रेम और सौहार्द का यह पावन उत्सव ॥","openingSubtitle":"A Sunlit Garden Wedding","hostLine":"Mrs. Nandini & Mr. Devendra Malhotra invite you to blossom in joy as we celebrate the union of","groomName":"Kabir","brideName":"Tara","joinWord":"&","groomParents":"Son of Nandini & Devendra Malhotra","brideParents":"Daughter of Shalini & Gautam Nair","weddingDate":"20 December 2026","weddingDay":"Sunday","weddingTime":"11:30 AM Onwards","primaryVenue":"Villa Camellia Botanical Gardens","primaryCity":"Bengaluru, Karnataka","mapQuery":"Lalbagh Botanical Garden Bengaluru","couplePhoto":"samples/couple-sample.png","closingQuote":"Under soft winter skies and fragrant magnolia trees, celebrate two hearts becoming home.","rsvpTitle":"With Warmth & Love","rsvpNames":["The Malhotra Family","The Nair Family"],"functions":[{"name":"Pastel Floral Mehndi","date":"19 Dec 2026","time":"01:00 PM","venue":"Glass Conservatory","dressCode":"Blush Rose & Mint Pastels"},{"name":"Twilight Acoustic Sangeet","date":"19 Dec 2026","time":"07:00 PM","venue":"Wisteria Pergola","dressCode":"Ivory & Champagne Chic"},{"name":"Daylight Garden Anand Karaj & Varmala","date":"20 Dec 2026","time":"11:30 AM","venue":"Camellia Lawn","dressCode":"Floral Organza & Pastel Silk"}]}',
  NULL,
  'assets/music/haldi-festive.m4a'
),
(
  'arjun-weds-kavya',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'hindu',
  'emerald-sangeet',
  'Arjun & Kavya',
  'Arjun',
  'Kavya',
  '22 December 2026',
  'Taj Lands End Grand Ballroom, Mumbai',
  '{"auspiciousHeader":"॥ शुभसंगीतम् ॥","invocationShloka":"गीत-संगीत और उत्सव की मधुर बेला में पधारें ।","openingSubtitle":"Lights, Rhythm & Midnight Revelry","hostLine":"Mr. & Mrs. Deshmukh together with Mr. & Mrs. Iyer invite you to dance under the stars at the wedding celebration of","groomName":"Arjun","brideName":"Kavya","joinWord":"&","groomParents":"Son of Anjali & Pradeep Deshmukh","brideParents":"Daughter of Vidya & Subramanian Iyer","weddingDate":"22 December 2026","weddingDay":"Tuesday","weddingTime":"08:00 PM Onwards","primaryVenue":"Taj Lands End Grand Ballroom","primaryCity":"Mumbai, Maharashtra","mapQuery":"Taj Lands End Mumbai","couplePhoto":"samples/couple-sample.png","closingQuote":"From dhol beats to disco lights — bring your dancing shoes and bless Arjun & Kavya!","rsvpTitle":"Team Groom & Team Bride","rsvpNames":["Deshmukh Family","Iyer Family"],"functions":[{"name":"Neon Haldi Poolside","date":"21 Dec 2026","time":"12:00 PM","venue":"Sea Breeze Deck","dressCode":"Vibrant Marigold & Resort"},{"name":"Starlight Sangeet Night","date":"21 Dec 2026","time":"08:30 PM","venue":"Emerald Ballroom","dressCode":"Metallic Emerald & Black Tie"},{"name":"Vivah & Champagne Toast","date":"22 Dec 2026","time":"07:00 PM","venue":"Seafront Pavilion","dressCode":"Regal Fusion Couture"}]}',
  NULL,
  'assets/music/sangeet-celebration.m4a'
),
(
  'zayd-weds-amina',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'muslim',
  'muslim-nikah',
  'Zayd & Amina',
  'Zayd',
  'Amina',
  '18 December 2026',
  'Noor Mahal Bagh, Lucknow',
  '{"auspiciousHeader":"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ","invocationShloka":"نکاحِ مسنون و دعوتِ ولیمہ — محبت اور برکت کا خوبصورت آغاز","openingSubtitle":"In the Name of Allah, Most Gracious, Most Merciful","hostLine":"Mrs. Farida & Mr. Tariq Siddiqui cordially solicit your gracious presence and heartfelt duas at the sacred Nikah of","groomName":"Zayd","brideName":"Amina","joinWord":"&","groomParents":"Son of Mrs. Farida & Mr. Tariq Siddiqui","brideParents":"Daughter of Mrs. Shabana & Mr. Nadeem Qureshi","weddingDate":"18 December 2026","weddingDay":"Friday","weddingTime":"07:30 PM Onwards","primaryVenue":"Noor Mahal Bagh & Pavilion","primaryCity":"Lucknow, Uttar Pradesh","mapQuery":"Bara Imambara Lucknow","couplePhoto":"samples/nikah-couple-sample.png","closingQuote":"بارک اللہ لکما وبارک علیکما وجمع بینکما فی خیر — Your presence and duas are our greatest blessing.","rsvpTitle":"طالبِ دعا • Talabgar-e-Dua","rsvpNames":["Tariq & Farida Siddiqui","Nadeem & Shabana Qureshi","Siddiqui & Qureshi Families"],"functions":[{"name":"Rasm-e-Heena & Dholki","date":"16 Dec 2026","time":"05:00 PM","venue":"Siddiqui Heritage Lawn","dressCode":"Emerald & Gold Sharara"},{"name":"Sacred Nikah Ceremony","date":"17 Dec 2026","time":"06:30 PM","venue":"Royal Jama Pavilion","dressCode":"Ivory & Gold Sherwani / Lehenga"},{"name":"Dawat-e-Walima","date":"18 Dec 2026","time":"07:30 PM","venue":"Noor Mahal Bagh","dressCode":"Regal Jewel Tones"}]}',
  NULL,
  'assets/music/nikah-serenade.m4a'
),
(
  'daniel-weds-grace',
  '',
  '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'christian',
  'christian-vows',
  'Daniel & Grace',
  'Daniel',
  'Grace',
  '19 December 2026',
  'St. Xavier Cathedral & Garden Manor, Goa',
  '{"auspiciousHeader":"I CORINTHIANS 13:4–8","invocationShloka":"Love is patient, love is kind. Two souls united by faith, hope, and timeless grace.","openingSubtitle":"Together with Their Beloved Families","hostLine":"Mr. Thomas & Mrs. Mary D''Souza joyfully invite you to share in the sacred vows uniting","groomName":"Daniel","brideName":"Grace","joinWord":"&","groomParents":"Son of Thomas & Mary D''Souza","brideParents":"Daughter of Joseph & Elena Fernandes","weddingDate":"19 December 2026","weddingDay":"Saturday","weddingTime":"04:00 PM Onwards","primaryVenue":"St. Xavier Cathedral & Garden Manor","primaryCity":"Old Goa, India","mapQuery":"Basilica of Bom Jesus Goa","couplePhoto":"samples/chapel-couple-sample.png","closingQuote":"So they are no longer two, but one flesh. Celebrate love, grace, and our forever after.","rsvpTitle":"RSVP • Warmest Regards","rsvpNames":["Thomas & Mary D''Souza","Joseph & Elena Fernandes"],"functions":[{"name":"Candlelight Welcome Soiree","date":"18 Dec 2026","time":"06:30 PM","venue":"Villa Azure Verandah","dressCode":"Resort Linen & Soft Ivory"},{"name":"Holy Matrimony & Nuptial Mass","date":"19 Dec 2026","time":"04:00 PM","venue":"St. Xavier Cathedral","dressCode":"Formal Suits & Pastel Gowns"},{"name":"Starlight Champagne Reception","date":"19 Dec 2026","time":"07:30 PM","venue":"Seaside Glass Manor","dressCode":"Black Tie & Evening Chic"}]}',
  NULL,
  'assets/music/chapel-strings.m4a'
)
ON DUPLICATE KEY UPDATE
  `pin_hash` = VALUES(`pin_hash`),
  `client_pin` = '',
  `religion` = VALUES(`religion`),
  `card_template` = VALUES(`card_template`),
  `couple_title` = VALUES(`couple_title`),
  `groom_name` = VALUES(`groom_name`),
  `bride_name` = VALUES(`bride_name`),
  `wedding_date` = VALUES(`wedding_date`),
  `primary_venue` = VALUES(`primary_venue`),
  `config_json` = VALUES(`config_json`),
  `video_url` = NULL,
  `music_url` = VALUES(`music_url`);
