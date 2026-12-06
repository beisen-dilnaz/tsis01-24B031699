# 02 — Content and privacy

## Content source of truth

All personal and academic content originates in the supplied assignment brief. The three-language source of truth is `src/lib/portfolio-content.ts`.

| Content                                             | Source and handling                                                                                                                            |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, student ID, university, major, year and group | Reproduced from the brief; no additional personal identifiers added                                                                            |
| Education dates and institutions                    | Limited to 2022–2024, 125 High School, Semey and 2024–Present, KBTU Information Systems                                                        |
| Academic subjects                                   | Limited to Software Engineering, Business Information Systems, and Data Collection and Preparation                                             |
| Interests                                           | Reading, Hiking and Volunteering; descriptions are general and make no achievement claims                                                      |
| GymFlow                                             | Description, technologies and contribution follow the brief; no usage statistics or outcomes added                                             |
| CrunchLab                                           | Description and contribution follow the brief; no research findings, revenue or performance claims added                                       |
| Future plans                                        | Limited to development, practical Information Systems knowledge, real projects, business analysis, data analytics and professional development |
| Contact                                             | Only https://github.com/beisen-dilnaz; no email, phone or other social account invented                                                        |

The translations are newly written for this implementation and require native-speaker review before academic submission where possible. Product names, technology names, the student ID and group identifier remain unchanged across languages.

## Photograph content

The student supplied four real photographs: KBTU (`IMG_2799.jpeg`), Reading (`IMG_0017.jpeg`), Hiking (`IMG_2770.jpeg`) and Volunteering (`IMG_2771.jpeg`). They are optimized as WebP and integrated through `src/lib/portfolio-photos.ts`. Alternative text describes the visible scene in all three languages without identifying people who cannot be verified from an image. The student must confirm copyright ownership and permission from recognizable people before public release.

## Privacy practices

- This is an academic personal portfolio.
- No account, registration or sign-in is requested.
- No contact or data-collection form exists.
- No analytics, advertising, tracking pixel or unnecessary third-party tracking is installed.
- The only intentional local browser write is the selected language (`dilnaz-portfolio-language`). It is not transmitted to a server by application code.
- Google Fonts receives ordinary font-resource requests when fonts are loaded; no personal form data is sent.
- GitHub is opened only after the visitor activates the external link.
- No sensitive personal information is intentionally displayed. The student ID and group are included because the assignment explicitly requests them; the student should confirm institutional publishing expectations before public release.
- External resources use HTTPS.

## Content review checklist

Before submission, Dilnaz should verify all names, dates, translations and project descriptions; confirm that the current-semester statement remains accurate; supply permitted photographs; and replace empty submission URLs only when real values exist.
