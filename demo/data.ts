export const groups = [
 ['Tuinmeubelen','Loungeset','Douglas loungesets op maat','Loungebank','Hoekbank voor buiten','Douglas hoekbanken op maat','U-bank voor buiten','Tuinbank','Tuintafel','Complete tuinset','Tuinstoelen','Picknicktafel','Ligbed en daybed','Balkonmeubels','Hockers en bijzettafels'],
 ['Buitenkeukens & bars','Buitenkeuken','BBQ-meubel','Kamado-meubel','Buitenbar','Bartafel','Barset met barkrukken','Steigerhouten barsets op maat'],
 ['Tuininrichting & opberging','Plantenbakken','Verhoogde moestuinbakken','Kussenbox en opbergkist','Tuinbank met opbergruimte','Kliko-ombouw','Airco- en warmtepompombouw','Houtopslag','Tuinkast'],
 ['Binnenmeubelen','Eettafel','Eiken boomstamtafels','Deens ovale eettafels','Visgraat eettafels','Houten en metalen tafelonderstellen','Salontafel','Eetbank','TV-meubel','Dressoir','Boekenkast','Kast en inbouwkast','Bureau','Bed','Wandplanken'],
 ['Zakelijk & horeca','Terrasmeubilair voor horeca','Horecatafels en banken','Horecabar','Restaurantinrichting','Kantoormeubilair','Vergadertafels','Bedrijfstuin en kantinemeubilair','Winkelinrichting','Meubilair voor sportverenigingen'],
 ['Houtsoorten & materialen','Steigerhouten meubels','Douglas tuinmeubels','Eiken meubels','Hardhouten tuinmeubels','Teakhouten tuinmeubels','Hout en staal'],
 ['Afwerking & extra’s','Loungekussens','Weerbestendige buitenkussens','Oliën en beitsen','Impregneren','Schuren en renoveren','Levering en montage op locatie']
];
export const cards = [
 ['Loungesets op maat','29068708','Losse banken of één geheel? Kies de opstelling, zitdiepte en hoogte die bij uw terras passen.','Loungeset'],
 ['Steigerhouten hoekbanken','10032376','Benut de hoek onder uw veranda met een lange zitbank en een korte zijde links of rechts.','Hoekbank voor buiten'],
 ['Tuintafels & tuinsets','37588542','Een lange tafel voor het hele gezelschap, met ruimte om de stoelen naar achteren te schuiven.','Tuintafel'],
 ['Buitenkeukens op maat','30725657','Geef uw barbecue een vaste plek, met werkruimte ernaast en opbergruimte eronder.','Buitenkeuken'],
 ['Binnenmeubelen op maat','271816','Van een laag dressoir tot een kast die precies tussen twee muren past.','Binnenmeubelen'],
 ['Horeca & terrasmeubilair','67468','Stem tafels en banken af op uw plattegrond, met voldoende loopruimte voor de bediening.','Terrasmeubilair voor horeca']
];
export const company={name:'Houtmeubeldesigns.nl',phone:'+31 6 33314793',city:'Nieuwerkerk aan den IJssel'};
const icons=['sun','flame','leaf','home','construction','layers','wrench'];
export const serviceCategories=groups.map(([name],i)=>({name,slug:'groep-'+i,icon:icons[i]}));
export const services=groups.flatMap(([, ...items],i)=>items.map((name,j)=>({name,category:serviceCategories[i].slug,slug:`${i}-${j}`,icon:icons[i],shortDesc:''})));
export const specializations=cards.map(([name,id,desc,item])=>({name,slug:id,image:`/${id}.webp`,imageAlt:name,desc,item}));
const region: [string,number,number][]=[
 [company.city,50,48], ['Capelle aan den IJssel',30,61], ['Rotterdam',12,72],
 ['Zevenhuizen',44,25], ['Moordrecht',70,42], ['Gouda',88,34],
 ['Waddinxveen',72,17], ['Moerkapelle',43,11], ['Bleiswijk',17,23],
 ['Bergschenhoek',12,41], ['Krimpen aan den IJssel',48,78], ['Ouderkerk aan den IJssel',77,65]
];
export const locations=region.map(([name,x,y])=>({name,x,y,slug:name.toLowerCase().replaceAll(' ','-')}));
export const galleryImages=[['29929810','Veranda in de avondzon'],['12778819','Loungestoelen op een beschut terras'],['6430742','Loungebank op houten vlonder'],['37588542','Lange tuintafel']].map(([id,alt])=>({src:`/${id}.webp`,alt}));
export const usps=[['clipboard','Op maat gemaakt','Afgestemd op uw ruimte'],['layers','Eigen houtkeuze','Van steigerhout tot eiken'],['home','Binnen en buiten','Voor uw woning en tuin'],['construction','Ook zakelijk','Terrassen en horeca']].map(([icon,title,subtext])=>({icon,title,subtext}));
export const recent=[
 ['Loungesets','Hoe meet u een hoekbank in?','Meet beide wanden vanaf dezelfde hoek. Let ook op openslaande deuren, regenpijpen en uitstekende vensterbanken.','Plak de buitenmaten van de bank met tape op de vloer. Zet een stoel op de plek van de salontafel en loop langs de bank. Zo ziet u of de doorgang naar de tuin breed genoeg blijft. Geef op een schets aan waar u de lange zijde wilt.'],
 ['Tuintafels','Hoeveel stoelen passen aan uw tafel?','Zet uw eigen stoelen naast elkaar met genoeg ruimte voor uw ellebogen. Meet vervolgens de totale breedte.','Vergelijk die maat met de ruimte tussen de tafelpoten, niet alleen met de lengte van het blad. Meet bij stoelen met armleuningen ook de hoogte tot de onderkant van de tafelrand.'],
 ['Houtkeuze','Welke afwerking past bij uw terras?','Een tafel onder een veranda krijgt minder regen te verduren dan een bank die het hele jaar buiten staat.','Bedenk eerst of u het hout natuurlijk wilt laten vergrijzen of de oorspronkelijke kleur wilt behouden. Vraag een proefstuk aan en bekijk dat buiten, zowel in de zon als in de schaduw. Bespreek ook hoe vaak u het hout wilt onderhouden.']
];
