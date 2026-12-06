# UGC-Portfolio
Martha, My Way — The Creative Studio
Visit the studio · Enquire about a collaboration

I’m Martha, a Berlin-based lifestyle creator and creative technologist. I bring a West African AuDHD perspective to English-language work across beauty, fashion, technology, home and travel.

Choose By Industry to explore the illustrated closet, or By Content Style to browse the Commercial, Creative and Signature film collections.
Project status
The mirror, closet and filmstrips are in place. The six industry files have been created. The sliding Polaroid galleries and shared sample links are the next build. The instructions below describe the planned editing workflow.
Where to edit
File	Purpose
index.html	Mirror homepage and scripted, text-only Ask Martha guide
byindustry.html	Closet artwork, six interactive objects and list view
bycontent.html	Now Showing, three filmstrips and View All 15
assets/	Public artwork, font, licence and thumbnails


Home always links to index.html. The file home.html belongs to Home & Living.
Industry collections
Each file holds up to four Polaroids. Each title has a short, reusable caption. Keep product names and prices out of these captions.
File	Card 1	Card 2	Card 3	Card 4
makeup.html	Storytelling — Makeup and conversation	Tutorials — Step-by-step looks	Comparisons — Side-by-side results	Before & After — The finished look
hair.html	Unboxing — First impressions	Before & After — The transformation	Wig Installation — Step-by-step styling	Natural UGC — Everyday wear and care
fashion.html	Unboxing — First impressions	Cinematic Commercials — Fashion in motion	Luxury on a Budget (LOB) — Style stories in photographs	Photo Carousels — Curated looks
tech.html	Problem & Solution — Everyday fixes	AI-Assisted Production — Behind the creative process	Interactive Experiences — Websites to explore	Neurodivergent-Led — Sensory-friendly features
home.html	DIY — Hands-on projects	Problem & Solution — Practical organisation	Aesthetic Videos — Interior details	POV & Comedy — Everyday moments at home
travel.html	Reviews — Stays, dining and experiences	Vlogs — Travel diaries	Neurodivergent-Led — Sensory-aware travel	Where To & Travel Tips — Places and practical advice


How the panels should work
- Open the selected collection over the closet. Use a right-hand drawer on desktop and a bottom sheet on mobile. Keep the closet visible behind it.
- Leave the image area blank until a real thumbnail is ready. A card without a destination has no play icon or active link.
- Open finished videos on YouTube in a new tab. Use an in-place gallery for photos and a direct website link for interactive projects.
- Make Commission Something Similar open an email with the collection or sample in the subject.
- Close with the visible close button or Escape. Restore the previous position and keyboard focus. Respect reduced motion.
Adding a sample once the panels are connected
1. Choose the industry file and matching card above.
2. Upload the real cover to assets/. Match the exact filename and extension, including uppercase letters.
3. Enter the thumbnail path, descriptive alt text and destination in that card. Keep its ID and style mapping stable.
4. For video, paste the YouTube Unlisted share link. Anyone with the link can reshare it. Keep private masters, client deliveries and rate cards out of this repository.
5. Test the same sample from both routes. Update future edits in the industry file only.
For example, a Fashion unboxing should appear under Fashion → Unboxing and Commercial → Unboxing & First Impressions with the same thumbnail and link. Independent samples must be identified accurately.
Filmstrip mapping
The 15 illustrated film covers are navigation artwork. Each frame should look up the corresponding cards from the industry files. Keep these four substyles distinct in the closet.
Industry card	Filmstrip destination
Makeup comparisons	Commercial → Problem & Solution
Home DIY	Commercial → Tutorials & Product Demonstrations
Travel reviews	Commercial → Authentic & Natural UGC
Where To & Travel Tips	Signature → Vlogs & Everyday Product Integration


Keep Travel Vlogs and Where To as separate cards. The two-industry limit applies to each curated style before grouping into filmstrip destinations.
Asset checklist
- Mirror — assets/mirror-desktop.PNG and assets/mirror-mobile.PNG
- Closet — assets/room-desktop.PNG and assets/room-mobile.PNG
- Guide and signature — assets/martha.jpg, assets/sig.ttf, assets/OFL.txt
- Featured artwork — assets/now-showing.jpg. Set youtubeID in bycontent.html when the matching video is ready.
- Filmstrip covers — 15 lowercase .png files directly inside assets/. Preserve the filenames listed in bycontent.html.
Local preview
Run python3 -m http.server 8000 from the repository root and open localhost:8000. Check both phone and desktop widths, keyboard navigation, image loading and email links. Test an empty card and a finished sample before publishing.
Ask Martha
The guide uses scripted replies and text only. After the gallery links are connected, point matching answers to the relevant collections. Direct pricing, availability and questions beyond the portfolio to Martha.
