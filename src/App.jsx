import React, { useState } from "react";
import { Routes, Route, useNavigate, useParams } from "react-router-dom";
import { HouseFill } from "react-bootstrap-icons";

// Import images
import pk1 from './assets/p1.jpg';
import pk2 from './assets/p2.jpg';
import pk3 from './assets/p3.jpg';
import pk4 from './assets/p4.jpg';
import pk5 from './assets/p5.jpg';
import pk6 from './assets/p6.jpg';
import pk7 from './assets/p7.jpg';
import pk8 from './assets/p8.jpg';
import pk9 from './assets/p9.jpg';
import pk10 from './assets/p10.jpg';
import pk11 from './assets/p11.jpg';
import pk12 from './assets/p12.jpg';
import pk13 from './assets/p13.jpg';
import pk14 from './assets/p14.jpg';
import pk15 from './assets/p15.jpg';
import pk16 from './assets/p16.jpg';
import pk17 from './assets/p17.jpg';
import pk18 from './assets/p18.jpg';
import pk19 from './assets/p19.jpg';
import pk20 from './assets/p20.jpg';
import pk21 from './assets/p21.jpg';
import pk22 from './assets/p22.jpg';
import pk23 from './assets/p23.jpg';
import pk24 from './assets/p24.jpg';
import pk25 from './assets/p25.jpg';
import pk26 from './assets/p26.jpg';
import pk27 from './assets/p28.jpg';
import pk28 from './assets/p29.jpg';
import pk29 from './assets/p30.jpg';
import back1 from './assets/bgb.jpg';
import head from './assets/header.jpg';
import inf from './assets/info.jpg';

function App() {
  const [movies] = useState([
    {
      id: 1,
      name: "Akkada Ammayi Ikkada Abbayi",
      year: "1996",
      duration: "2h 35m",
      casting: "Pawan Kalyan, Supriya Yarlagadda",
      des: "Harichandra Prasad and Vishnu Murthy are two wealthy and powerful rivals in a village. Harichandra Prasad's daughter Supriya and Vishnu Murthy's son Kalyan study in the same residential college, where they both engage in few quarrels and bets. Kalyan and his gang attempt to enter a girls' hostel and succeeds at last, and he wins a bet with Supriya. Slowly their love blossoms under these petty things and they return to their village, where they are separated at the railway station by their parents. Their vacation ends and Kalyan reaches the railway station to get back to his college, but Supriya does not turn up. Kalyan learns that her marriage is fixed, and gets off the train to reach Supriya's house. But he is thrashed by Harichandra Prasad and his men. Meanwhile, Supriya's wedding is postponed due to her grandmother's death. Using this to their advantage, Kalyan and Supriya elope. Her brother and his men become involved in a fight with Kalyan. In the end, Vishnu Murthy saves Harichandra Prasad from being drowned, and everyone realises their mistake. They reunite the lovers and get them married.",
      trailer: "https://youtu.be/Vl5a-mrhXGk?si=HPATqNdlTJMan3-a",
      img: pk1
    },
    {
      id: 2,
      name: "Gokulamlo Seeta",
      year: "1997",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi",
      des: "Pawan Kalyan is a careless and spoiled son of a rich man, Muddu Krishnayya. Kalyan has every weakness that a rich and careless youth can have, and Baburao helps him in all his activities. Once, Kalyan and his friend/employee Bhaskar attend a function where Kalyan spots Sirisha singing on stage. He is impressed by her beauty and tries to woo her but doesn't succeed. At the same time, Bhaskar, too, is impressed by her and expresses his love to her but is rejected by Sirisha. A disheartened Bhaskar tries to commit suicide but is saved.Sirisha accepts his love and leaves to see her mother to seek her blessings for their wedding. However, her mother tries to marry her off to her cousin, Sriram. Sirisha writes a letter to Bhaskar to take her away and save her from this marriage. Kalyan is shocked when he learns that Bhaskar is in love with the same Sirisha who rejected him but agrees to bring her. Kalyan manages to bring Sirisha to Bhaskar's house, but Bhaskar's parents oppose this marriage by insulting Sirisha. Kalyan loses his temper and hits Bhaskar's father, adding fuel to the fire. A disheartened Sirisha leaves their house but is saved by Kalyan and taken to his house.His father and servant, Malli, suspect their relationship, and this suspicion spreads among Kalyan's friends. Sirisha accuses Kalyan of the rumors, and this brings about a change in Kalyan's attitude towards women and his life. He decides to marry Sirisha and asks his father to help him in this regard. However, his father insults her, and she returns to her mother. Kalyan, after learning of his father's mistake, reaches Sirisha's house but is discouraged by her cousin and mother. He goes on a hunger strike until she accepts his love. In the end, Muddu Krishnayya apologizes for his mistake and unites the lovers.",
      trailer: "https://youtu.be/A1GSImWk8Uk?si=foSUE_cRzJMJWKRJ",
      img: pk2
    },
    {
      id: 3,
      name: "Suswagatham",
      year: "1998",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Devayani",
      des: "Ganesh (Pawan Kalyan), a college graduate has been following a college girl, Sandhya for the past four years, trying to express his love. Though Sandhya had often warned Ganesh not to follow her, he still does. Ganesh's friend Peter (Karan) introduces him to Sandhya's friend (Sadhika), who tries to help him with his love, but fails. Ganesh, on his birthday, tries to express his love to Sandhya, but is caught by her father (Prakash Raj), who is a police officer, who puts him away for harassing his daughter. Later, Ganesh's father, Dr. Chandrashekhar, a reputed psychologist (Raghuvaran) bails him out. Ganesh's father and him are very close to each other as he had lost his mother in his childhood. Despite being lenient, his father asks him and his friends to work and get settled. One day, Ganesh emotionally states to his father that he badly needs Sandhya and he agrees to take the proposal.Ganesh's father goes to Sandhya's father with a marriage proposal for him. But Sandhya's father, as usual arrogant, insults him. He then decides to take his daughter and his wife to his sister's house in Hyderabad, but changes his mind in the bus. Ganesh thinks Sandhya is in Hyderabad and goes to search for her. Meanwhile, Ganesh's father dies the same day he had left, in a road mishap after he witnesses a boy committing suicide because his girlfriend had left him. Ganesh's friends desperately try to trace his whereabouts, but they cannot find him. Peter ends up performing the last rites of Ganesh's father. Ganesh arrives and is heartbroken that he could not even perform his father's cremation.Sandhya now realises her love for Ganesh. She reveals her feelings for him and tells him that she wants to spend the rest of her life with him and asks to wait at the regular bus stop. But Ganesh rejects her love and tells her that he had lost four years of his life and his father for her love and says that she is not worth it. The next day, Sandhya still waits at the bus stop for him to come. Ganesh's friends start a restaurant with his father's name and Ganesh attends the job interview suggested by his father.",
      trailer: "https://youtu.be/iwdC7TGACSk?si=vTXgDT1i9nYXy9A6",
      img: pk3
    },
    {
      id: 4,
      name: "Tholi prema",
      year: "1998",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Keerthi Reddy",
      des: "Balu is the youngest son in his family and carefree. His father often scolds him, but his uncle and mother dote on him, and so does his brother. He has a bunch of friends to hang around. On a late Diwali night, Balu's father is angry with him, and he goes out for a stroll. On this night, Balu happens to see a girl Anu playing with children. He instantly falls for her. Later, he encounters various circumstances but can't reach her.Meanwhile, Anu is impressed with Balu when he saves a child's life on the motorway unknown to him; she tries to get his autograph but fails. Balu leaves for Ooty for his studies and accidentally meets Anu on the way when his taxi breaks down. Anu gives Balu a lift and leaves her driver to help the taxi driver. While on the way, Anu's car slips into a valley due to a rash lorry driver. Enraged, Balu makes an effort to save Anu and rescues her to safer ground. Trying to save Anu, Balu slips off into a valley. Anu is depressed that Balu sacrificed himself to save her, searches for him, and loses hope. Balu is saved by a truck driver and admitted to a hospital.",
      trailer: "https://youtu.be/-mWLtM8MIzs?si=O1fMliVoZJByuUIO",
      img: pk4
    },
    {
      id: 5,
      name: "Thammudu",
      year: "1999",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Preeti Jhangiani,Aditi Gowitrikar",
      des: "Subramanyam aka Subbu aka Subhash is the youngest son of a family. He is a wastrel and gypsy and spends his days roaming around with girls, hanging around with his friends, and constantly failing his exams. Subbu's behaviour always shows hatred and disgust towards his father, Viswanadh, who is a cafe owner. Subbu's elder brother, Chakri, on the other hand is a college level kickboxer and Viswanadh's favorite son. Chakri spends his days rigorously training for the inter college kickboxing championship, but ends up losing to his kickboxing arch rival, Rohit, who is from the elite Model College. While training, he and Rohit end up running into each other and Chakri always is shamed for his poor background as Chakri attends Government College. Jaanu aka Janaki is Subbu's neighbor and secretly in love in Subbu. Subbu is unaware that Jaanu is in love with him. Subbu usually considers Jaanu as a source of money and cars to impress girls and constantly borrows money and cars. Jaanu's father is a garage owner.",
      trailer: "https://youtu.be/gr7TttotBD8?si=fc_UfoW8sHUh3EBQ",
      img: pk5
    },
    {
      id: 6,
      name: "Badri",
      year: "2000",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, Amisha patel, Renu Desai",
      des: "A young man reforms his rough ways for love, facing challenges from the girl's family.",
      trailer: "Badri is an ad agency director who is challenged by his fiancé Vennela that no other girl on earth would probably love him more than Vennela does. Badri takes up the challenge immediately, where Vennela shows a beautiful girl named Sarayu and asks him to approach her. After a few meetings, Sarayu falls for Badri. However, Sarayu's brother Nanda, who is excessively fond and protective of Sarayu, wants to finish Badri since he knows that Badri and Vennela are destined for marriage. Everything goes well for Badri because he realizes his love for Sarayu and reunites with her after Vennela and Nanda's approval.",
      img: pk6
    },
    {
      id: 7,
      name: "Kushi",
      year: "2001",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Bhumika",
      des: "The film opens when Madhu and Siddhu are born. Madhu's family is based in Kaikaluru of Andhra Pradesh and Siddhu's family is from Kolkata. As babies, Madhu and Siddhu meet in a shopping complex.Madhu and her father love each other dearly. Madhu's father wants her daughter to get married and wanted to keep his son-in-law with them and so that his daughter will not leave him. However, her groom elopes with his girlfriend, apologizing to Madhu that he did not want to ruin another girl's life.Siddhu receives a visa for higher studies in Canada, his car met with an accident on his way to airport, which results him hospitalized for a period. Coincidentally, he receives Madhu's blood. Madhu convinces her father to go for higher studies and not be bothered with marriage. Sidhu cannot make it to Canada and joins the same college as Madhu. Incidentally, they meet in a temple. They become good friends, while also helping Madhu's friend, Santhi, and Siddhu's friend, Babu, who are in love. Santhi's father is a big goon, and Madhu and Siddhu ensure that Santhi and Babu do not reveal their love to Shanti's father and get into any trouble. One day while Madhu is studying for exams, Siddhu happens to come. Madhu's sari moves in the breeze, revealing her navel. Siddhu ogles it. Madhu accuses Siddhu of ogling, and Siddhu denies it. An argument breaks out leading to them accusing each other of hiding their feelings for the other. They end their friendship.",
      trailer: "https://youtu.be/R6DU9WKJ5G0?si=89dpCls21mHbw8jY",
      img: pk7
    },
    {
      id: 8,
      name: "Johnny",
      year: "2003",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Renu Desai",
      des: "Johnny loses his mother when he was a kid. He runs away from his alcoholic father Ravishankar and dysfunctional family. Years later, from a small time club fighter, Johnny becomes a mixed martial arts coach. One day, a woman named Geetha lodges a police complaint on Johnny for beating up a man. Later, she discovers that it was a misunderstanding. Both become friends and eventually get married.After marriage, Johnny finds out that his wife is suffering from leukemia. He relocates to Mumbai to pay for her medical treatment and finds himself in dire need to pay for the medical expenses. While competing at an amateur kickboxing competition, Johnny is bought out by the organizer Tatya for a lump sum offer to compete with two international martial artists. Johnny defeats them and earns a sum of ₹200,000 overnight, which he uses for Geeta's treatment.",
      trailer: "https://youtu.be/zAtgTpO-724?si=noLdILx9IkJCDNLx",
      img: pk8
    },
    {
      id: 9,
      name: "Gudumba Shankar",
      year: "2004",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, Meera Jasmine",
      des: "Gudumba Shankar is a small-time thief who makes a living by arresting people. On his way to Mumbai, he accidentally meets Gowri. Both of them are forced to travel together. A few more incidents make them good friends. Shankar realizes that Gowri is a girl who ran away from her house. By then, they start having feelings for each other. A rowdy named Kumaraswamy wants to marry Gowri forcibly, as her astrology is auspicious for him, and this is why she runs away from her home. Soon, Kumarasamy takes Gowri back to the house.Kumaraswamy is extremely superstitious and heavily depends on the astrology of Parabrahma Swamy. Shankar blackmails Parabrahma (to disclose his illicit affair) and joins the wedding house as the wedding planner along with Paidiraju and two other buddies. Shankar later tricks Kumaraswamy into thinking that Gowri is inauspicious to him and that if he marries her he will be destroyed. He plans elaborate tricks by burning or hurting someone wherever Gowri is involved. After Kumaraswamy leaves, Shankar marries Gowri, but Kumaraswamy comes and beats up Shankar and kidnaps Gowri. Shankar miraculously wakes up, beats up everyone, and takes Gowri back.",
      trailer: "https://youtu.be/t222hgULtPs?si=P5LUBwu_Y0ZAZlw6",
      img: pk9
    },
    {
      id: 10,
      name: "Balu",
      year: "2005",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Shriya Saran, Neha Oberoi",
      des: "The story starts with a rowdy Daasanna, the follower of another uncontrollable rowdy, Naayudamma, warning the people of the Mahankali market. At the same time, Balu sets up a new flower stall in the market. He impresses Daasanna by making him believe that he worships Daasanna's mother, thereby getting relieved of the taxes set up by Daasanna. The people of the market get new hopes looking at Balu's style of impressing the rowdies. Balu comes to the city with his mother Rajeswari Devi, sister-in-law, nephew, and friend. As the story goes on, Balu meets Swetha, but both start fighting with each other.One night, Balu's mother walks to an empty bungalow. She faints there, remembering her past in which her husband Ranga Rao and her son would be killed because they supported the people of Mahankali market in getting the rights on the land. The next day Swetha comes to the hospital to visit Balu's mother and falls in love with Balu. Swetha dares to propose to Balu, but he rejects her love. On the other side, Balu, through Daasanna, tries to steal the documents of the Mahankali market, which are with Nayudamma at that time and are actually to be sold to Khan. Balu makes Nayudamma believe him by saving him from a planned bomb blast. When Khan arrives, he realizes thar Balu is none other than Ghani, who worked under him a few years back.",
      trailer: "https://youtu.be/JOC2VsiYH6g?si=y279VEtaVaMGRd4O",
      img: pk10
    },
    {
      id: 11,
      name: "Bangaram",
      year: "2006",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Meera Chopra",
      des: "Bangaram is a reporter at a news channel who dreams of getting into an international news channel of BBC. To fulfill his dream, he needs Peddi Reddy's signature but gets entangled with his daughters Sandhya and Vindhya. Later, Bhooma Reddy wins over Peddi's heart and is able to convince him to marry Sandhya to his brother, but Sandhya already has her own love story with Vinay. Bangaram, feeling guilty about foiling Sandhya's escape plan and the mean looks from Vindhya, decides to help her by taking her to the city. Later, Vinay also loses contact with them because of the confusion caused by a bomb blast. Bangaram is able to find Vinay with the help of a taxi driver and his company. Bhooma and his goons chase them, but each time, Bangaram saves Sandhya and Vinay. Unable to capture Sandhya, Bhooma kidnaps Vindhya and blackmails Bangaram that his brother will marry her if Sandhya is not returned. Bangaram goes to Bhooma, kills him and all his henchmen, and saves Vindhya. In the end, it is revealed that Bangaram ultimately finds his own love during return train journey.",
      trailer: "https://youtu.be/IZD9wXXyrb8?si=NUWinIhyYl0OV1_K",
      img: pk11
    },
    {
      id: 12,
      name: "Annavaram",
      year: "2006",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Asin",
      des: "A young man reforms his rough ways for love, facing challenges from the girl's family.",
      trailer: "Annavaram is a blacksmith living in a remote village, where he has a beloved sister named Varam. As he seeks a groom for Varam, he encounters numerous humorous incidents. Annavaram confides in his friend Narasimha that he wishes for his sister to live in a good city after her marriage. When a city suitor proposes to Varam, Annavaram agrees to the match and accompanies the newlyweds to Hyderabad. There, he falls in love with Aishwarya after a series of mishaps.During his time in Hyderabad, Annavaram saves a court witness from Tappas Balu, a notorious don who controls central Hyderabad. He also discovers Gutkha Pandu, a local don who rules northern Hyderabad and disrupts Varam's husband's canteen business. In a confrontation at Golconda Fort, Narasimha is murdered by Puranapool Ganga, Gutkha Pandu’s elder brother, who dominates southern Hyderabad. Varam’s husband advises Annavaram to leave Hyderabad for his sister’s happiness. After Narasimha's funeral, Annavaram departs his hometown, claiming he has secured a job at a cloth manufacturing company, but in reality, he embarks on a mission.",
      img: pk12
    },
    {
      id: 13,
      name: "Jalsa",
      year: "2008",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, ileana",
      des: "Sanjay Sahu aka Sanju is a post-graduate and works as an aerobics instructor. He is in love with Indu, who wishes to marry him. She makes him meet her father, who is a police officer and also happens to be his old acquaintance. Her father declines to approve of their love, and she is forced to marry according to her father's choice. Meanwhile, Indu's sister Bhagyamathi aka Bhagi and her friend Jyothsna aka Jo are chased by hoodlums before being rescued by Sanju. Furthermore, Jo and Bhagi are ragged in the college before being again rescued by Sanju. Both begin to like Sanju and even decide to propose their love to him without their knowledge of the other. However, it is Jo who proposes first to Sanju, who rejects her. Careful after seeing her friend's love rejected, Bhagi, with the help of Seenu, begins wooing Sanju.Bhagi keeps wooing Sanju in different ways under Seenu's supervision. Seenu keeps advising Bhagi with new ideas to impress Sanju. With Seenu's idea, Bhagi vacates the previous tenants in Sanju's house and gets into the house to woo Sanju. She keeps trying in many ways to impress him, which evokes comedy. Bhagi keeps meeting Sanju and tries to know more about him. After many comical situations coming their way, love blossoms between them, but unfortunately at a party where Jo is also one of the attendees, she spills all the beans about Bhagi. Sanju is infuriated and ends their relationship. Later that party, however, when having a conversation with Bhagi, a drunken Sanju begins to showcase that he is not a correct fit to her, yet the unending love of Bhagi towards Sanju makes him fall for her. Both again get into a relationship, marking it with a kiss.",
      trailer: "https://youtu.be/68wSTlrw_RQ?si=_Apnu7gD1u3eR6Ch",
      img: pk13
    },
    {
      id: 14,
      name: "Puli",
      year: "2010",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Nikheesha patel",
      des: "A woman, while searching for her missing husband, an honest police officer, faces inhumane treatment from the local police. During her search, she encounters a goon named Saleem and discovers that he killed her husband. As Saleem attempts to kill her, she manages to escape and takes refuge in a local temple. It is revealed that she is pregnant with a son named Puli. Saleem makes another attempt to kill her and assumes she is dead after she falls from a short waterfall. Unbeknownst to him, she survives and vows to make Puli a police officer.Years later, when terrorists in Malaysia attack the Prime Minister of India, Puli, now an IPS officer, kills all the terrorists, saving the PM's life and restoring the honor of the police. At the subsequent award ceremony, Puli demands and establishes a special task force equipped with advanced technology, composed of honest and capable police officers. He sets up a ₹1 police phone booth outside police stations for those who do not receive justice or experience complacency from police officers. Puli leads the special team with his trusted officers.",
      trailer: "https://youtu.be/HZhHgWQuS3M?si=98VaLjMTKdTZcKVF",
      img: pk14
    },
    {
      id: 15,
      name: "Teen Maar",
      year: "2011",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Trisha,kriti Kharbanda",
      des: "Michael Velayudham (Pawan Kalyan) is a chef in Italy. He is an easygoing chap who flirts with girls and enjoys his affairs. His ambition is to go to the US and work in New York for a stockbroker. He dates Meera Sastri (Trisha), an art restoration professional in Cape Town. After a year, they agree to break up as she has to move to India for work, and he believes long-distance relationships do not work.In Cape Town, Michael meets Senapathi (Paresh Rawal), the owner of a restaurant, who narrates the love story of his friend Arjun Palwai (Pawan Kalyan) with Vasumati (Kriti Kharbanda), which occurred around 1981. Meanwhile, after Meera moves to India, Michael fails to connect with any other girl. To prove to her that he has moved on, he meets a blonde girl named Michelle (Danah Marks) in a bar and dates her. However, Meera is proposed to by her family friend, politician Sudheer (Sonu Sood), and she agrees to marry him, only to prove that she has moved on too.",
      trailer: "https://youtu.be/COs_agPAJF0?si=qSwWeRYrUCbvDeHk",
      img: pk15
    },
    {
      id: 16,
      name: "Panjaa",
      year: "2011",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Sarah-Jane Dias",
      des: "Jai is a Kolkata-based hitman working for a don named Bhagavan, and they together share a business rivalry with Kulkarni. Bhagavan's psychotic son, Munna, returns to India after 8 years.Apart from his gangster life, Jai also owns a nursery where he raises a variety of plants along with his friend, Chotu. He also appoints a caretaker for the nursery, Sandhya. He soon starts hanging out frequently with Sandhya trying to keep his criminal life from her as he develops feelings for her. One day, Munna mistreats his father's accountant and confidant, Sabapathy, and humiliates him by urinating on him in front of the latter's neighbors. Receiving no support from Bhagavan, Sabapathy joins Kulkarni's gang, making Bhagavan order Jai to kill him. As per the plan, Jai kidnaps Rahul, the son of Kulkarni's younger brother, Sampath. He asks Guruvayya to hold Rahul hostage at a club until he is back with Sabapathy. He demands a meeting with Sabapathy in exchange for Rahul's freedom. Sabapathy tells him that he switched sides not to retaliate, but to protect himself. Munna, on the other hand, visits the club and is attracted to the club dancer, Jhanvi, who is also Jai's childhood friend, and inquires about her in the club. Learning from Guruvayya that she loves Jai, Munna is enraged and kills Rahul after he teases him for being an incel and kills Kulkarni's henchman, who came to pick up Rahul.",
      trailer: "https://youtu.be/B9OHoUedTrU?si=CmnBouvBMw04GPUa",
      img: pk16
    },
    {
      id: 17,
      name: "Gabbar Singh",
      year: "2012",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Sruthi Hasan",
      des: "Venkataratnam Naidu lives with his mother, stepfather Naidu, and younger half-brother Ajay in Kondaveedu. His stepfather is always partial towards Ajay, much to Venkataratnam's anger. He stops caring about others' opinions and renames himself after the fictional character Gabbar Singh. As his resentment towards his brother and stepfather grows, Gabbar Singh runs away from home. His stepfather eventually finds him and sends him to a boarding school away from Kondaveedu.Twenty-one years later, Gabbar Singh is a police officer posted as the Circle Inspector (CI) for the Kondaveedu region. His anger towards his brother and stepfather remains unchanged, and he lives separately from them. Though he wants to live with his mother in his new house, she prefers to stay with Naidu. Ajay is a gambling addict with debts all over the village. Gabbar Singh falls in love with a handicraft vendor named Bhagya Lakshmi.Siddhappa Naidu is a local goon who, with his uncle's help, aspires to become the MLA of the region in the upcoming by-election. He seeks nomination from the ruling party. Although Siddhappa despises Gabbar Singh for obstructing his illegal activities, he tries to win him over. Gabbar Singh refuses, stating that he knows Siddhappa's true nature and warns him. Angered by Gabbar Singh's response, Siddhappa sends goons to disrupt the Kondaveedu market yard. Gabbar Singh confronts and defeats them, reopening the market yard. Enraged, Siddhappa plans to kill Gabbar Singh, but his uncle advises speaking with the Home Minister to have Gabbar Singh transferred out of Kondaveedu. The minister denies their request and advises Siddhappa to make peace with Gabbar Singh or risk his political ambitions.",
      trailer: "https://youtu.be/EztUsjJAh0E?si=_uAaJPRrv48vFgor",
      img: pk17
    },
    {
      id: 18,
      name: "Cameraman Gangatho Rambabu",
      year: "2012",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Tamannaah Bhaatia",
      des: "Rambabu is a short-tempered mechanic who has a kind heart as well as a tendency to react to various social incidents shown or published in the electronic media. After studying and observing his personality, Ganga, a cameraman from NC Channel, offers him a job as a journalist, which he accepts. Jawahar Naidu, who is the state's ex-CM, tries to collapse the current government headed by Chandrasekhar Reddy and regain the post of CM, where he is strongly supported by his son, Rana Ranababu Naidu, a newbie to politics.Dasaradh Ram is a reputed journalist who supplies proof of the scams and atrocities committed by Jawahar Naidu to NC channel, only to be brutally murdered by Ranababu. Although everyone, including the police, is aware that Ranababu is behind this, they remain silent out if fear. Rambabu valiantly opposes him and gets him arrested. However, Ranababu is released from prison with the help of his political contacts, and he challenges Rambabu to become the CM by using the media. A war ensues between Rambabu and Ranababu, where Rambabu enters politics. For gaining political mileage, Ranababu starts a movement opposing the presence of non-Telugu people in Andhra Pradesh. It gains huge traction and he even injures Rambabu severely, but he is rescued by Smitha, who works for a rival news channel.Rambabu later joins Smitha's news channel after getting discharged from the hospital. He tricks Ranababu into making some controversial statements on air, thus destroying the momentum of his movement. To gain sympathy votes, Ranababu makes Jawahar Naidu deliver his last speech and kills him, which is secretly recorded by Ranababu's driver, who later calls Rambabu and Smitha to show them the video. After this, Smitha arrives and shoots Rambabu, where she steals the video and makes a deal with Ranababu to disclose the whole for a hefty price.",
      trailer: "https://youtu.be/-S4J8FKnNKY?si=8WnnQBSZ0MRmWepC",
      img: pk18
    },
    {
      id: 19,
      name: "Attarintiki Daredi",
      year: "2013",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Samantha,Pranitha",
      des: "In Milan, wheelchair-bound business tycoon Raghunandan reveals to his grandson, Gautham Nanda, his wish to mend relations with his estranged daughter Sunanda, whom he disowned for marrying Rajashekar against his wishes. Determined to reconcile the family before Raghunandan's 80th birthday, Gautham travels to Hyderabad, India. Disguised as a driver named Siddhartha, he earns the trust of Rajashekar, who has suffered a heart attack, and his family by admitting Rajashekar to the hospital.Gautham, posing as Siddhartha, is hired as a driver by Sunanda and befriends her eldest daughter, Prameela, while Sunanda’s second daughter, Sasi, grows suspicious of him and his friend Paddu, Rajashekar's nurse. Sunanda discloses to Gautham that she is aware of who he is and warns him from doing anything with an intent to take her back to Raghunandan whom she refuses to forgive as the latter shot Rajashekar in his arm in a fit of rage when they got married after eloping. Gautham saves Prameela from a suicide attempt and she divulges that she was trying to run away with Rohith, whom Gautham assumed to be the kidnapper. Prameela requests Gautham to bring Rohith to her as he is being forced to marry Neelamani, daughter of a fierce factionist Siddhappa Naidu, the very next day and Gautham obliges to her plea.Gautham and Paddu travel to Siddhappa’s village to retrieve Rohith, but Sasi inadvertently falls into their jeep and suffers from amnesia. To protect her, Gautham pretends to be her lover, whom she ran away with against her mother’s wishes. Gautham and Paddu successfully rescue Rohith, but are pursued by Siddhappa and his men. During a confrontation, Sasi regains her memory. Siddhappa then confronts Rajashekar and Sunanda, demanding compensation for the damage caused to her daughter and their reputation. To prevent further conflict, Sunanda offers to get Sasi married to Siddhappa’s elder son and Rajashekar dismisses Gautham from his job. Sasi confesses her love for Gautham, which is overheard by her cousin.",
      trailer : "https://youtu.be/6yH0ViJrXhM?si=F2WUclb3B7_YpfJo",
      img: pk19
    },
    {
      id: 20,
      name: "Gopala Gopala",
      year: "2015",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, Kota Srinivasa Rao",
      des: "Kanneganti Gopala Rao, an atheist and successful businessman, lives with his deeply religious wife Meenakshi and their school-aged son Moksha. He owns a store that sells the idols of Hindu Gods and has prospered in his business. Gopala Rao disrupts a dangerous ritual organized by the fraudulent Godman Siddheswar Maharaj, prompting a furious Maharaj to threaten him with dire consequences.His life takes a turn when an earthquake destroys his shop, which was mortgaged and laden with loans. The insurance company denies his claim, citing the disaster as an Act of God, leaving Gopala Rao in dire financial straits. He attempts to sell the land where his shop was located, but the property is deemed impure due to the shattered idols.In a bid for justice, Gopala Rao decides to sue God, a move that shocks his wife and is met with skepticism from legal professionals. He eventually secures the help of Akbar Khan, a disabled lawyer, who agrees to assist him under the provision of the Indian Constitution that allows self-representation if no lawyer is available. Gopala Rao's lawsuit garners attention, and he names self-styled Godmen — Leelaladhara Swamy, Siddheswar Maharaj and Gopika Matha — as representatives of God in the case.During the legal proceedings, Gopala Rao faces threats and physical attacks from supporters of Leeladhara Swamy. Lord Krishna in the disguise of a common man named Govinda Gopala Hari rescues Gopala Rao and drops him home. Gopala Rao learns that a few fundamentalists threw stones at his residence, causing his father-in-law to take Meenakshi and Moksha away with him. Hari helps Gopala Rao by purchasing his mortgaged house and provides him with financial support until the case is resolved.Gopala Rao's public appearance on television criticizing fraudulent Godmen and superstitions boosts his popularity. Hundreds of people, denied insurance due to Act of God provisions, join Gopala Rao, leading him to send legal notices to Mullahs and Catholic priests, who appear at court along with Leeladhara Swamy and others. They demand ₹500 crore in compensation, causing stress for the insurance company.",
      trailer : "https://youtu.be/FQNlo89vgJo?si=3HuZMCtYj-72BJGJ",
      img: pk20
    },
    {
      id: 21,
      name: "Sardaar Gabbar Singh",
      year: "2016",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Kajal Agarwal",
      des: "Sardaar Gabbar Singh (2016) is an action-packed Telugu film starring Pawan Kalyan as the fearless and rebellious cop, Gabbar Singh. The story is set in the princely town of Rattanpur, which is under the oppressive rule of Bhairav Singh (Sharad Kelkar), a ruthless landlord who exploits the villagers and forces them to obey his commands.To bring order to the town, the government appoints Sardaar Gabbar Singh, a daring and unconventional police officer. With his signature style, humor, and intense action, he challenges Bhairav Singh’s dominance. Amidst this battle, he falls for Princess Arshi (Kajal Aggarwal), who stands as a symbol of hope for the people. As Sardaar fights for justice, he faces several betrayals, high-stakes action, and emotional moments, leading to an explosive showdown with Bhairav Singh.The film blends action, comedy, and romance, with Pawan Kalyan’s energetic performance and mass appeal driving the narrative.",
      trailer : "https://youtu.be/nTK4FUsFXC4?si=Crlsu1qukHMpyBSB",
      img: pk21
    },
    {
      id: 22,
      name: "Katamarayudu",
      year: "2017",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, Shruthi Hasan",
      des: "Kattula Katamarayudu, known as Katama, is a brave and selfless man living in the village of Oddaanchatram with his four younger brothers. Katama is deeply devoted to his siblings, often sacrificing his own happiness for their well-being. The brothers are notorious for getting into fights, and their lawyer, Bail Lingam, frequently bails them out of legal trouble. Katama is vehemently opposed to marriage, believing that a wife might create discord among his brothers. Despite promising not to fall in love or marry, his brothers secretly have girlfriends.The brothers, wanting Katama's approval for their relationships, learn from his childhood friend that Katama once loved a girl named Avantika. They hatch a plan to reintroduce Avantika to Katama, hoping he will fall for her again. However, they discover that Avantika is now married with children. Undeterred, they find another woman named Avantika, believing Katama will fall for her simply because of her name. Initially reluctant, Katama eventually falls in love with the new Avantika.Katama soon clashes with a businessman named Radia, who controls the village market. Radia tries to kill Katama's brothers, prompting Katama to kidnap Radia's son, Juttu Ranga. After a fierce confrontation, Katama orders Radia to leave the village.While traveling to Avantika's village, she tells Katama about her family. Her father, Bhupathi, is a respected man who abhors violence, while her brother, a violent man, was killed. Bhupathi refused to bury his son's body, committing himself to peace and harmony in the village. During the journey, goons attack the train, but Katama fights them off, surprising Avantika, who believed he was non-violent.",
      trailer : "https://youtu.be/x_edrxN44Rs?si=JfhHdDebaghelCiM",
      img: pk22
    },
    {
      id: 23,
      name: "Agnyathavaasi",
      year: "2018",
      duration: "2h 30m",
      casting: "Pawan Kalyan,Keerthi Suresh, Anu Emannuel",
      des: "Govinda Vindha Bhargav, a powerful businessman, receives news of his younger son Mohan Bhargav's death in a car accident while in Italy. Soon after, assassins enter his hotel room, and one of them holds up a phone. On the other end, Vindha's friends Sarma and Varma reveal that they orchestrated his son's death and plan to take over his empire. Vindha secretly records this conversation before being killed by the gunmen.The news of Vindha s death reaches his second wife, Indrani Bhargav, who discovers the audio file of Vindha's alleged killers. She contacts Appaji, the brother of Vindha's deceased first wife Krishnaveni, to summon an unknown person. Appaji informs the unknown person, who is revealed to be Abhishikth Bhargav, Vindha's eldest son. After performing his father's last rites in Varanasi, Abhi travels from Assam to Hyderabad, where his father's possible killers live. He gets a job in his father's company under the pseudonym Balasubramanyam and befriends Sukumari, Varmas daughter, and Suryakantham, Sarma's secretary.Abhi discovers that the recorded phone conversation was faked, as there are no international calls registered on Sarma and Varma's phones. Meanwhile, unknown assailants attempt to kill Abhi, but he kills them in self-defense. The last attacker reveals that the true mastermind is Seetharam, the son of Vindha's former business partner, Dheenabandhu.",
      trailer : "https://youtu.be/97h9fBWltBM?si=jesv0MDkJoU3zxz-",
      img: pk23
    },
    {
      id: 24,
      name: "Vakeel Saab",
      year: "2021",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Shruthi Haasan",
      des: "Pallavi, Zareena, and Divya are independent, middle-class working women living together in Hyderabad. One night, after their car breaks down on a highway, Pallavi's friend Viswa offers them a lift. Later, Bunty and Viswa rush a severely injured Vamsi to the hospital. Meanwhile, the three women return home in a taxi, appearing shaken, implying their involvement in the incident. They try to move on, but Vamsi, seeking revenge, threatens them, leading to Zareena losing her job. The local police, aware of Vamsi's powerful connections through his father, MP Korentla Rajendra, discourage the women from filing a complaint.The next day, Pallavi is kidnapped by Vamsi's friends, who threaten, blackmail, and molest her in a moving car before dropping her back home, leaving her traumatized. A few days later, Pallavi is arrested based on a complaint from Vamsi, who labels the women as prostitutes and charges Pallavi with attempted murder. In despair, Zareena and Divya encounter Satyadev, a seemingly alcoholic man who suggests they seek emergency bail. Initially skeptical of his help, they later learn that Satyadev was once a reputable lawyer but was suspended for four years after harming a fellow lawyer in court. Concurrently, his wife Amrutha died due to pregnancy complications while he was away on an important case, leading him into depression and alcoholism. Although he initially declines to help, an attack by Rajendra's men motivates Satyadev to represent Pallavi in court.",
      trailer : "https://youtu.be/3yrGi5HzM7g?si=hYEYK4_2MSBwcjq7",
      img: pk24
    },
    {
      id: 25,
      name: "Bheemla Nayak",
      year: "2022",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Rana, Nithya Menon",
      des: "Daniel Shekhar, an ex-Havaldar, and his driver cross the state border from Telangana to Andhra Pradesh on a night. The police at the check post stop them for carrying liquor beyond the permissible quota but a drunken Danny, who is furious that his sleep is disturbed, beats them up. SI Bheemla Nayak arrives and hits Danny, explaining his offense. Danny refuses by saying that his destination was in Telangana but Nayak arrests him nonetheless since Danny has physically crossed the border, entered Andhra. A constable humiliates Danny by removing his panche, which further aggravates his anger.The police file an FIR but after going through his phone contacts, they are shocked to know that Danny is the son of an influential politician and is connected to politically powerful men. Nayak informs the same to CI Kodanda Ram who asks him to treat Danny with respect. Nayak tries to reconcile with Danny but he refuses to budge. Nayak threatens him with a gun and they sit together. Danny then annoys Nayak for a drink. With no option left, Nayak opens a bottle from the seized liquor and serves, which Danny secretly films on his phone. The following day, Danny is taken to court where he is sentenced to 14-day imprisonment.",      trailer : "https://youtu.be/rcUw6vkmnOg?si=F0xSYfghOe9pxI8j",
      img: pk25
    },
    {
      id: 26,
      name: "BRO",
      year: "2023",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Raasi, Kota Srinivasa Rao",
      des: "Markandeyulu Mark is an IT employee in Hyderabad, who prioritizes his own interests above those of his family, which includes his mother, sisters Veena and Gayathri, brother Arun (working in the United States), and girlfriend Ramya. One day, while returning from a road trip from Vizag to Hyderabad, Mark meets with an accident and dies. He wakes up in a strange dark place where he encounters a man dressed in black who introduces himself as Time or Titan. Time informs Mark that his time on Earth is over.Desperate, Mark pleads with Time to send him back, arguing that his family and company rely on his job. He promises to stabilize his personal and professional life before departing for good. Time grants him three months to get his affairs in order, with the conditions that he must keep the agreement secret and that Time will always accompany him. Mark survives the accident and returns home, with Time by his side.Over the next three months, Mark faces numerous challenges, all witnessed by Time. He is overlooked for the General Manager position in favour of Venugopal, a young IIM graduate, prompting Mark to resign in protest. Shortly after, he learns that his mother, Easwari, has collapsed and is diagnosed with early-stage Parkinson's disease, requiring treatment in the United States. Realizing his savings are insufficient, Mark resumes his job.",
      trailer : "https://youtu.be/ArOm-GWR6Zk?si=2RRubgyZke2rBgHj",
      img: pk26
    },
    {
      id: 27,
      name: "Hari Hara Veera Mallu",
      year: "2025",
      duration: "2h 30m",
      casting: "Pawan Kalyan, Nidhi Agarwal",
      des: "The story of Hari Hara Veera Mallu is set in 17th-century Mughal India, a period of immense political upheaval and power struggles. The film centers on the titular character, Hari Hara Veera Mallu (played by Pawan Kalyan), a legendary heroic warrior with a knack for robbing from the rich to help the poor—a true Robin Hood figure.Veera Mallu's path crosses with a formidable gang leader known as Dora. Initially, their relationship is one of rivals, but they eventually form an unlikely alliance to steal a priceless collection of diamonds.Meanwhile, the Mughal Empire is in a state of chaos. The ruthless prince Aurangzeb will stop at nothing to secure the throne. He orchestrates the murder of his own brother to eliminate a rival for power and publicly executes three other key figures by beheading them, sending a clear message of his tyrannical authority.Back in his own world, Veera Mallu falls in love with Panchami, a beautiful and cunning woman. However, their romance is short-lived. After successfully acquiring the diamonds, Panchami betrays Veera Mallu, steals the gems, and leaves him for dead.",
      trailer : "https://youtu.be/Qv-NEQJehVU?si=PdFkm0fcf0KvTKQY",
      img: pk27
    },
    {
      id: 28,
      name: "OG",
      year: "Upcoming...!",
      duration: "Not Available",
      casting: "Pawan Kalyan,Priyanka Mohan",
      des: "OG revolves around a ruthless don named Ojas Gambheera OG who returns to Mumbai following his ten year disappearance, to kill another crime boss, Omi Bhau",
      trailer : "https://youtu.be/ePOglweqy7o?si=oUZPW-Aavl0zaag9",
      img: pk28
    },
    {
      id: 29,
      name: "Ustaad Bhagat Singh",
      year: "Upcoming",
      duration: "Not available",
      casting: "Pawan Kalyan, Sree Leela, Raasi Khanna",
      des: "After his family's murder by former foes, an IPS officer and his daughter fake deaths. Trouble ensues when the enemies discover their survival, prompting the officer to confront them to safeguard his child.",
      trailer : "https://youtu.be/KYuj9hffF20?si=49AvmpLj7yheAt7z",
      img: pk29
    },
    

     
  ]);

  return (
    <Routes>
      <Route path="/" element={<MovieList movies={movies} />} />
      <Route path="/movie/:id" element={<MovieInfo movies={movies} />} />
    </Routes>
  );
}

function MovieList({ movies }) {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredMovies = movies.filter((movie) =>
    movie.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{backgroundImage: `url(${back1})`,backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover"}}>
      <nav style={{ position: "fixed", width: "100%", top: 0,display:"flex",backgroundImage:`url(${head})`,backgroundRepeat:"no-repeat",backgroundPosition:"center", backgroundSize:"cover" }}>
        <div style={{margin:"35px 50px 15px 40px"}}>
          <HouseFill size={45} color="grey" />
        </div>
        <header style={{ display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center"}}>
          <div style={{ margin:"23px 0px 15px 150px" }}>
            <span style={{ fontFamily: "fantasy", fontWeight: "bolder", fontSize: "50px",color:"whitesmoke"}}>🎥 వెండితెర 📽️</span>
          </div>
          <div style={{border:"none",borderRadius:"15px",margin:"30px 100px 15px 20px"}}>
            <input
              className="form-control"
              type="search"
              placeholder="Search for a movie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: "300px",height:"40px",borderRadius:"15px",border:"none", backgroundColor:"#F0F0F0" }}
            />
          </div>
        </header>
      </nav>

      {/* Movie Cards */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "space-around", marginTop: "105px" }}>
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div key={movie.id} className="card-body"
              style={{
                border: "4px double black", height: "440px", width: "285px",
                borderRadius: "15px", backgroundColor: "#f8f9fa",margin:"15px 30px 3px 3px"
              }}>
              <img src={movie.img} alt={movie.name}
                style={{
                  height: "250px", width: "284px", borderTopLeftRadius: "10px",
                  borderTopRightRadius: "10px", borderBottom: "3px solid black"
                }} />
              <h3 style={{ textAlign: "center", height: "50px", fontFamily: "sans", marginTop: "3px" }}>{movie.name}</h3>
              <p style={{
                textAlign: "center", backgroundColor: "red",
                borderRadius: "5px"
              }}>Year: {movie.year}</p>
              <div style={{ padding: "12px", display: "flex", justifyContent: "center" }}>
                <button
                  className="btn btn-success"
                  style={{ width: "300px", height:"40px",borderRadius:"15px",border:"none",backgroundColor:"blue",color:"whitesmoke",fontWeight:"bolder",fontStyle:"fantasy",cursor:"pointer"}}
                  onClick={() => navigate(`/movie/${movie.id}`)}>Watch on YouTube</button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px", fontSize: "20px" }}>No movies found</p>
        )}
      </div>

      <footer style={{marginTop:"10px"}}>
        <span style={{
          backgroundColor: "black", color: "white",
          paddingLeft: "45%", paddingRight: "45%",height:"30px", width:"100%"
        }}>All rights reserved</span>
      </footer>
    </div>
  );
}

function MovieInfo({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Movie not found</h2>;
  }

  return (
    <div style={{ display: "flex", padding: "20px",color:"black",backgroundImage: `url(${inf})`,backgroundRepeat: "no-repeat", backgroundPosition: "center", backgroundSize: "cover"}}>
      <div style={{
        borderRadius: "15px", border: "2px solid grey",
        height: "500px", width: "400px", padding: "10px"
      }}>
        <img src={movie.img} alt={movie.name}
          height="400px" width="400px"
          style={{ borderRadius: "15px" }} /><br />
        <h4 style={{ paddingLeft: "30%",backgroundColor:"brown", color:"black",width:"250px",height:"20px",borderRadius:"5px" }}>Released: {movie.year}</h4><br />
        <span style={{ marginLeft: "26%",backgroundColor:"bisque", color:"black",width:"250px",height:"90px",borderRadius:"5px" }}>Screen Time: {movie.duration}</span>
      </div>
      <div style={{
        paddingLeft: "15px", border: "2px solid whitesmoke",
        paddingRight: "15px", marginLeft: "20px",borderRadius:"10px",
      }}>
        
        <h1 style={{textDecoration:"underline"}}>{movie.name}</h1>
        <h3>Casting:  {movie.casting}</h3>
        <p>{movie.des}</p>
        <button style={{
          border: "none", backgroundColor: "red",
          height: "50px", width: "220px", fontSize: "larger",
          fontWeight: "bolder", borderRadius: "15px"
        }}>
          <a href={movie.trailer} target="_blank" rel="noopener noreferrer" style={{ color: "white", textDecoration: "none" ,cursor: "pointer",}}>
            Watch on YouTube
          </a>
        </button><br></br>
        {/* <button onClick={<MovieList/>} style={{}}>Back to Home</button> */}
      </div>
    </div>
  );
}

export default App;
