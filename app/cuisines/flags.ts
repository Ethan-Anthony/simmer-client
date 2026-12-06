// Flag emoji for each cuisine name TheMealDB uses (nationality or country name).
// The value is the country's two-letter ISO code; cuisineFlag turns it into the emoji.
// Cuisines a chef made up (e.g. "Fusion") have no flag.
const COUNTRY_CODES: Record<string, string> = {
  afghan: "AF", albanian: "AL", algerian: "DZ", american: "US", andorran: "AD", angolan: "AO",
  "antiguan, barbudan": "AG", argentina: "AR", argentine: "AR", armenian: "AM", aruban: "AW",
  australian: "AU", austrian: "AT", azerbaijani: "AZ", bahamian: "BS", bahraini: "BH",
  bangladeshi: "BD", barbadian: "BB", belarusian: "BY", belgian: "BE", belizean: "BZ",
  beninese: "BJ", bermudian: "BM", bhutanese: "BT", bolivian: "BO", "bosnian, herzegovinian": "BA",
  brazilian: "BR", british: "GB", bruneian: "BN", bulgarian: "BG", burkinabe: "BF", burmese: "MM",
  burundian: "BI", cambodian: "KH", cameroonian: "CM", canadian: "CA", "cape verdian": "CV",
  caymanian: "KY", "central african": "CF", chadian: "TD", chilean: "CL", chinese: "CN",
  colombian: "CO", congolese: "CG", "costa rican": "CR", croatian: "HR", cuban: "CU", cypriot: "CY",
  czech: "CZ", danish: "DK", djibouti: "DJ", dominican: "DO", dutch: "NL", ecuadorean: "EC",
  egyptian: "EG", emirati: "AE", "equatorial guinean": "GQ", eritrean: "ER", estonian: "EE",
  ethiopian: "ET", faroese: "FO", fijian: "FJ", filipino: "PH", finnish: "FI", france: "FR",
  french: "FR", gabonese: "GA", gambian: "GM", georgian: "GE", german: "DE", ghanaian: "GH",
  gibraltar: "GI", greek: "GR", greenlandic: "GL", grenadian: "GD", guadeloupian: "GP",
  guamanian: "GU", guatemalan: "GT", "guinea-bissauan": "GW", guinean: "GN", guyanese: "GY",
  haitian: "HT", honduran: "HN", "hong konger": "HK", hungarian: "HU", icelander: "IS", india: "IN",
  indian: "IN", indonesian: "ID", iranian: "IR", iraqi: "IQ", irish: "IE", israeli: "IL",
  italian: "IT", ivorian: "CI", jamaican: "JM", japanese: "JP", jordanian: "JO", kazakhstani: "KZ",
  kenyan: "KE", kirghiz: "KG", kosovar: "XK", kuwaiti: "KW", laotian: "LA", latvian: "LV",
  lebanese: "LB", liberian: "LR", libyan: "LY", liechtensteiner: "LI", lithuanian: "LT",
  luxembourger: "LU", macedonian: "MK", malagasy: "MG", malawian: "MW", malaysian: "MY",
  maldivan: "MV", malian: "ML", maltese: "MT", mauritian: "MU", mexican: "MX", moldovan: "MD",
  mongolian: "MN", montenegrin: "ME", moroccan: "MA", mosotho: "LS", motswana: "BW",
  mozambican: "MZ", namibian: "NA", nepalese: "NP", netherlands: "NL", "new zealander": "NZ",
  "ni-vanuatu": "VU", nicaraguan: "NI", nigerian: "NG", nigerien: "NE", "north korean": "KP",
  norway: "NO", norwegian: "NO", omani: "OM", pakistani: "PK", palestinian: "PS", panamanian: "PA",
  "papua new guinean": "PG", paraguayan: "PY", peruvian: "PE", polish: "PL", portuguese: "PT",
  "puerto rican": "PR", qatari: "QA", romanian: "RO", russian: "RU", rwandan: "RW",
  "saint lucian": "LC", salvadoran: "SV", sammarinese: "SM", samoan: "WS", "saudi arabian": "SA",
  senegalese: "SN", serbian: "RS", seychellois: "SC", "sierra leonean": "SL", singaporean: "SG",
  slovak: "SK", slovakia: "SK", slovene: "SI", "solomon islander": "SB", somali: "SO",
  "south african": "ZA", "south korean": "KR", "south sudanese": "SS", spanish: "ES",
  "sri lankan": "LK", sudanese: "SD", surinamer: "SR", swedish: "SE", swiss: "CH", syrian: "SY",
  tadzhik: "TJ", taiwanese: "TW", tanzanian: "TZ", thai: "TH", togolese: "TG", tongan: "TO",
  trinidadian: "TT", tunisian: "TN", turkish: "TR", turkmen: "TM", tuvaluan: "TV", ugandan: "UG",
  ukrainian: "UA", "united states": "US", uruguayan: "UY", uzbekistani: "UZ", venezuela: "VE",
  venezuelan: "VE", vietnamese: "VN", yemeni: "YE", zambian: "ZM", zimbabwean: "ZW",
  // Names chefs are likely to type
  english: "GB", usa: "US", spain: "ES", italy: "IT", mexico: "MX", japan: "JP", china: "CN",
  korean: "KR", greece: "GR", turkey: "TR", germany: "DE", brazil: "BR", peru: "PE",
};

// Each letter A–Z has its own indicator character starting at code point 0x1F1E6.
const toFlag = (code: string) =>
  String.fromCodePoint(...[...code].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

// "Italian" -> "🇮🇹", "United States" -> "🇺🇸", "Fusion" -> "" (no flag).
export const cuisineFlag = (name: string) => {
  const code = COUNTRY_CODES[name.trim().toLowerCase()];
  return code ? toFlag(code) : "";
};
