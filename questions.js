
/*
 * PEP Open
 * Original Assessment Question Bank
 * Grade 6 Mathematics and Ability Test
 */

const questionBank = {

    6: {

        mathematics: [

            {
                question: "A school has 480 pupils. Three-eighths are in Grade 6. If 40% of Grade 6 pupils are boys, how many are girls?",
                options: ["72", "108", "120", "180"],
                answer: 1,
                topic: "Fractions and percentages",
                explanation: "480 × 3/8 = 180. Girls represent 60% of 180, which equals 108."
            },

            {
                question: "A tank is three-fifths full. After adding 24 litres, it is nine-tenths full. What is its total capacity?",
                options: ["60 litres", "72 litres", "80 litres", "90 litres"],
                answer: 2,
                topic: "Fractions",
                explanation: "9/10 − 3/5 = 3/10. Therefore, 24 ÷ 3 × 10 = 80 litres."
            },

            {
                question: "A bus leaves at 11:47 a.m. and travels for 2 hours and 38 minutes. When does it arrive?",
                options: ["1:25 p.m.", "2:15 p.m.", "2:25 p.m.", "2:35 p.m."],
                answer: 2,
                topic: "Elapsed time",
                explanation: "11:47 a.m. + 2 hours = 1:47 p.m. Adding 38 minutes gives 2:25 p.m."
            },

            {
                question: "A rectangle has a perimeter of 84 cm. Its length is twice its width. What is its area?",
                options: ["196 cm²", "294 cm²", "392 cm²", "588 cm²"],
                answer: 2,
                topic: "Measurement",
                explanation: "Length + width = 42. Width = 14 cm and length = 28 cm. Area = 392 cm²."
            },

            {
                question: "An item costs $2,400 after a 20% discount. What was its original price?",
                options: ["$2,880", "$3,000", "$3,200", "$3,600"],
                answer: 1,
                topic: "Percentages",
                explanation: "$2,400 represents 80% of the original price. 2400 ÷ 0.8 = $3,000."
            },

            {
                question: "The ratio of red to blue counters is 3:5. There are 64 counters altogether. If 8 blue counters are removed, what is the new ratio?",
                options: ["3:4", "4:5", "3:5", "5:6"],
                answer: 0,
                topic: "Ratio",
                explanation: "There are 24 red and 40 blue counters. Removing 8 blue leaves 32. The ratio 24:32 simplifies to 3:4."
            },

            {
                question: "The average of five numbers is 24. Four of the numbers are 18, 21, 27 and 30. What is the fifth number?",
                options: ["21", "22", "24", "26"],
                answer: 2,
                topic: "Statistics",
                explanation: "The total is 5 × 24 = 120. The four known numbers total 96. Therefore, the missing number is 24."
            },

            {
                question: "A farmer sells two-thirds of 360 mangoes and gives away one-quarter of the remainder. How many mangoes remain?",
                options: ["30", "60", "90", "120"],
                answer: 2,
                topic: "Multi-step reasoning",
                explanation: "After selling 240 mangoes, 120 remain. One-quarter of 120 is 30. Therefore, 90 remain."
            },

            {
                question: "A rectangular floor measures 6 m by 4.5 m. Square tiles have sides of 50 cm. How many tiles are required?",
                options: ["54", "81", "108", "120"],
                answer: 2,
                topic: "Area and unit conversion",
                explanation: "The floor area is 27 m². Each tile covers 0.25 m². Therefore, 27 ÷ 0.25 = 108 tiles."
            },

            {
                question: "A number is increased by 25% and becomes 150. What is the original number?",
                options: ["112.5", "120", "125", "130"],
                answer: 1,
                topic: "Reverse percentages",
                explanation: "150 represents 125% of the original number. 150 ÷ 1.25 = 120."
            }

        ],

        ability: [

            {
                question: "What number comes next: 3, 8, 18, 38, 78?",
                options: ["118", "148", "156", "158"],
                answer: 3,
                topic: "Number patterns",
                explanation: "Each number is multiplied by 2 and increased by 2. Therefore, 78 × 2 + 2 = 158."
            },

            {
                question: "All roses are flowers. No flowers are made of metal. Which statement must be true?",
                options: [
                    "All flowers are roses.",
                    "Some roses are metal.",
                    "No roses are made of metal.",
                    "All metal objects are flowers."
                ],
                answer: 2,
                topic: "Deductive reasoning",
                explanation: "Since every rose is a flower and no flower is made of metal, no rose can be made of metal."
            },

            {
                question: "Book is to reading as telescope is to:",
                options: ["Writing", "Observing", "Measuring", "Listening"],
                answer: 1,
                topic: "Verbal analogies",
                explanation: "A book is used for reading, while a telescope is used for observing distant objects."
            },

            {
                question: "Anna is taller than Ben. Carla is shorter than Ben but taller than David. Who is the second tallest?",
                options: ["Anna", "Ben", "Carla", "David"],
                answer: 1,
                topic: "Ordering and logic",
                explanation: "The order from tallest to shortest is Anna, Ben, Carla, David."
            },

            {
                question: "What letter comes next: A, C, F, J, O?",
                options: ["T", "U", "V", "W"],
                answer: 1,
                topic: "Letter patterns",
                explanation: "The letter positions increase by 2, 3, 4, 5 and then 6. O is position 15. Position 21 is U."
            },

            {
                question: "If CAT becomes DBU by moving each letter one position forward, what does DOG become?",
                options: ["EPH", "EOG", "FPI", "CNE"],
                answer: 0,
                topic: "Coding and decoding",
                explanation: "D becomes E, O becomes P, and G becomes H."
            },

            {
                question: "A clock loses 5 minutes every hour. It is correct at 8:00 a.m. What will it display at the actual time of 2:00 p.m.?",
                options: ["1:25 p.m.", "1:30 p.m.", "1:35 p.m.", "2:30 p.m."],
                answer: 1,
                topic: "Applied reasoning",
                explanation: "Six hours pass. The clock loses 6 × 5 = 30 minutes, so it displays 1:30 p.m."
            },
            {
               
                question: "The first four boxes in a sequence contain 2, 4, 8 and 16 balls respectively. Each subsequent box contains twice as many balls as the previous box. How many balls are in the first six boxes altogether?",
 

                options: ["62", "96", "124", "126"],
                answer: 3,
                topic: "Pattern application",
                explanation: "The next two boxes contain 32 and 64 balls. The total is 2 + 4 + 8 + 16 + 32 + 64 = 126."
            },

            {
                question: "Every member of a chess club plays chess. Some chess players also play football. Which conclusion must be true?",
                options: [
                    "Every chess club member plays football.",
                    "No chess club member plays football.",
                    "Every chess club member plays chess.",
                    "Every football player belongs to the chess club."
                ],
                answer: 2,
                topic: "Logical conclusions",
                explanation: "Only the statement that every club member plays chess is guaranteed by the information."
            },

            {
                question: "Using the rule a × b + a, the pair (3, 4) produces 15 and (5, 2) produces 15. What does (6, 3) produce?",
                options: ["18", "21", "24", "27"],
                answer: 2,
                topic: "Rule application",
                explanation: "Apply the stated rule: 6 × 3 + 6 = 24."
            }

        ]

    }

};
