export const site = {
  name: 'Layla Hassan', brand: 'Photography', location: 'Cairo, Egypt',
  nav: {Home:'/', Gallery:'/gallery', About:'/about', Packages:'/packages', Contact:'/contact'},
  book:'Book a session', skip:'Skip to content', menu:'Menu', close:'Close',
  credit:'Preview photography from Pexels', license:'https://www.pexels.com/license/',
  home:{title:'Wedding & portrait', subtitle:'photography in Cairo', intro:'From the first look to the last dance. Wedding days, portraits, and celebrations photographed with care.', action:'View the gallery', featured:'Selected work', close:'Have a date in mind?', hero:26741258, closingPhoto:15592053, picks:[169198,1239291,587741]},
  gallery:{title:'The gallery', intro:'Wedding days, portrait sessions, and gatherings.', filters:['All work','Weddings','Portraits','Events'], previous:'Previous photo', next:'Next photo', open:'Open photograph'},
  about:{title:'Behind the camera', intro:'I’m Layla, a wedding and portrait photographer based in Cairo.', body:['On a wedding day, I make time for the family photographs and leave room for the moments that happen on their own. During portraits, I’ll guide you through the first few frames and give you time to settle in.','Before a shoot, we’ll talk through the people you want photographed, the places you have in mind, and how the day will unfold.'], photo:774909},
  packages:{title:'Photography packages', intro:'Sample rates in Egyptian pounds. Share your date and plans for a tailored quote.', action:'Ask about this package', currency:'EGP', options:[
    ['Portrait Session','4,500',['60-minute session','One location in Cairo','25 edited photographs']],
    ['Wedding Day','22,000',['Up to 8 hours of coverage','Couple and family portraits','Private online gallery']],
    ['Event Coverage','8,000',['Up to 3 hours of coverage','Guest, venue, and detail photographs','Private online gallery']],
  ]},
  contact:{title:'Booking inquiries', intro:'Tell me what you’re planning, who’ll be there, and the date you have in mind.', email:'bookings@laylahassan.example', whatsappNumber:'', whatsapp:'Chat on WhatsApp', unavailable:'A WhatsApp booking number hasn’t been added yet.', send:'Open email draft', subject:'Photography booking inquiry', choose:'Choose a session', note:'The form opens an email draft. A booking inbox needs to be configured for delivery.', fields:{name:'Your name',email:'Email address',service:'Session type',date:'Preferred date',message:'Tell me about your plans'}},
}
export const photos = [
  [26741258,'Weddings','Bride and groom embracing in a garden','tall'],
  [1024993,'Weddings','A couple on their wedding day','wide'],
  [169198,'Weddings','Guests seated at a seaside wedding ceremony','tall'],
  [1239291,'Portraits','A woman looking toward the camera','square'],
  [587741,'Events','Dessert table at an outdoor reception','tall'],
  [931796,'Weddings','A wedding celebration','wide'],
  [774909,'Portraits','A woman in a close-up portrait','tall'],
  [1181406,'Events','People gathered indoors','wide'],
  [15592053,'Weddings','Bride and groom embracing in an illuminated Cairo garden','tall'],
  [3760854,'Portraits','Portrait of a woman','tall'],
  [2747449,'Events','Concert crowd under blue stage lights','square'],
  [1444442,'Weddings','Henna and bangles on a bride’s hands','square'],
].map(([id,category,alt,crop]) => ({id,category,alt,crop,src:'/photos/'+id+'.jpg',source:'https://www.pexels.com/photo/'+id+'/'}))
