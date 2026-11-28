// Font families are loaded in App.js with useFonts.
export const fonts = {
  heading: 'DMSerifDisplay_400Regular',
  headingItalic: 'DMSerifDisplay_400Regular_Italic',
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  bold: 'DMSans_700Bold',
};

// Ready-made text styles. Use them like: <Text style={typography.title}>
const typography = {
  display: { fontFamily: fonts.heading, fontSize: 40, lineHeight: 46 },
  title: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 36 },
  subtitle: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 28 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  bodyBold: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: fonts.medium, fontSize: 14 },
  caption: { fontFamily: fonts.regular, fontSize: 13 },
  // Small spaced-out uppercase text, e.g. "ALBERTA, CANADA"
  eyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' },
};

export default typography;
