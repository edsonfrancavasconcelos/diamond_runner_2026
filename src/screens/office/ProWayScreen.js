// Autor: Edson Vasconcelos | Diamond Runner 2026 | WayPro — experiência de streaming
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useState } from "react";
import {
    Alert,
    Animated,
    Easing,
    Image,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from "react-native-svg";

import { useTheme } from "../../i18n/context/ThemeContext";
import { useTexts } from "../../i18n/hooks/useTexts";

const videoPrincipal = require("../../assets/videos/DIAMONDRUNNER_UP1.mp4");

const PALETTE = {
  primary: "#2c94bc",
  gold: "#FFD700",
  darkBg: "#0c3c74",
  softGray: "#a4bccc",
};

const VIDEO_TITLE = "Diamond Runner 2000";
const COVER = require("../../assets/images/capa_video_1.jpg");
const WAYPRO_COVER = require("../../assets/images/waypro_cover.png");
const DEMO_PROGRESS = {
  levelKey: "progressDiamond",
  percent: 70,
  nextAchievementKey: "progressMasterRunner",
};

export default function ProWayScreen() {
  const { theme } = useTheme();
  const texts = useTexts("proway");
  const styles = createStyles(theme);

  const [playing, setPlaying] = useState(false);
  const [heroScale] = useState(() => new Animated.Value(1));
  const [heroZoom] = useState(() => new Animated.Value(1));
  const [featuredScale] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(heroZoom, {
          toValue: 1.025,
          duration: 10000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(heroZoom, {
          toValue: 1,
          duration: 10000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [heroZoom]);

  const player = useVideoPlayer(videoPrincipal, (p) => {
    p.loop = false;
  });

  // Android: dispara o play após o VideoView estar visível e com controles
  useEffect(() => {
    if (playing) player.play();
  }, [playing, player]);

  const handleWatch = () => {
    setPlaying(true);
    player.play();
  };

  const openCoursesLibrary = async () => {
    const url = "https://drive.google.com/drive/folders/17d3ALVE1TFOu8UYaPQfJ38V-UQCqy2hW?usp=sharing";

    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error("Erro ao abrir biblioteca:", error);
      Alert.alert(
        texts.libraryErrorTitle || "Não foi possível abrir a biblioteca",
        texts.libraryErrorMessage || "Tente novamente mais tarde."
      );
    }
  };

  const handleStartJourney = () => {
    openCoursesLibrary();
  };

  const animateHero = (toValue) => {
    Animated.timing(heroScale, {
      toValue,
      duration: 120,
      useNativeDriver: true,
    }).start();
  };

  const animateFeatured = (toValue) => {
    Animated.timing(featuredScale, {
      toValue,
      duration: 120,
      useNativeDriver: true,
    }).start();
  };

  const handleClose = () => {
    player.pause();
    player.currentTime = 0;
    setPlaying(false);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={["#04142E", "#0C3C74", "#05101F"]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <Svg
        width="100%"
        height="100%"
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        accessible={false}
      >
        <Defs>
          <RadialGradient id="prowayGlow">
            <Stop offset="0" stopColor="#2c94bc" stopOpacity="0.22" />
            <Stop offset="1" stopColor="#2c94bc" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="prowayDiamondGlow">
            <Stop offset="0" stopColor="#bcdcf4" stopOpacity="0.3" />
            <Stop offset="1" stopColor="#2c94bc" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Ellipse cx="15%" cy="24%" rx="60%" ry="34%" fill="url(#prowayGlow)" />
        <Ellipse cx="90%" cy="72%" rx="48%" ry="28%" fill="url(#prowayGlow)" />
        <Circle cx="88%" cy="16%" r="28" fill="url(#prowayDiamondGlow)" />
        <Svg x="86%" y="14%" width="16" height="20" viewBox="0 0 16 20">
          <Path d="M8 1 L15 8 L8 19 L1 8 Z" fill="#bcdcf4" fillOpacity="0.22" />
        </Svg>
        <Circle cx="7%" cy="12%" r="1.5" fill="#bcdcf4" fillOpacity="0.45" />
        <Circle cx="92%" cy="32%" r="1" fill="#bcdcf4" fillOpacity="0.4" />
        <Circle cx="4%" cy="48%" r="1" fill="#bcdcf4" fillOpacity="0.35" />
        <Circle cx="96%" cy="57%" r="1.5" fill="#bcdcf4" fillOpacity="0.4" />
        <Circle cx="8%" cy="76%" r="1" fill="#bcdcf4" fillOpacity="0.35" />
        <Circle cx="91%" cy="89%" r="1.5" fill="#bcdcf4" fillOpacity="0.4" />
      </Svg>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.column}>
          <Text style={styles.progressGreeting}>{texts.progressGreeting}</Text>
          <View style={styles.progressCard}>
            <Text style={styles.progressExample}>{texts.progressExample}</Text>
            <View style={styles.progressLevelRow}>
              <View style={styles.progressLevelInfo}>
                <Text style={styles.progressLabel}>{texts.progressCurrentLevel}:</Text>
                <Text style={styles.progressLevel}>{texts[DEMO_PROGRESS.levelKey]}</Text>
              </View>
              <Ionicons name="diamond" size={30} color={PALETTE.primary} />
            </View>
            <View style={styles.progressBarHeading}>
              <Text style={styles.progressLabel}>{texts.progressLabel}</Text>
              <Text style={styles.progressPercent}>{DEMO_PROGRESS.percent}%</Text>
            </View>
            <View
              style={styles.progressTrack}
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={texts.progressLabel}
              accessibilityValue={{ min: 0, max: 100, now: DEMO_PROGRESS.percent }}
            >
              <View style={[styles.progressFill, { width: `${DEMO_PROGRESS.percent}%` }]} />
            </View>
            <View style={styles.progressAchievement}>
              <Ionicons name="trophy" size={20} color={PALETTE.gold} />
              <View style={styles.progressAchievementText}>
                <Text style={styles.progressLabel}>{texts.progressNextAchievement}:</Text>
                <Text style={styles.progressAchievementTitle}>{texts[DEMO_PROGRESS.nextAchievementKey]}</Text>
              </View>
            </View>
          </View>
          <View style={styles.heroCard}>
            <View style={styles.heroBanner}>
              <Animated.View style={[styles.heroContent, { transform: [{ scale: heroZoom }] }]}>
                <Image source={WAYPRO_COVER} style={styles.heroImage} resizeMode="cover" />
                <Animated.View style={[styles.startButton, { transform: [{ scale: heroScale }] }]}>
                  <TouchableOpacity
                    style={styles.startButtonTouchable}
                    onPress={handleStartJourney}
                    onPressIn={() => animateHero(0.95)}
                    onPressOut={() => animateHero(1)}
                    activeOpacity={0.9}
                    hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
                    accessibilityRole="button"
                    accessibilityLabel={texts.libraryTitle || "Biblioteca de Aulas"}
                  >
                    <View style={styles.startButtonIcon}>
                      <Ionicons name="play" size={16} color={PALETTE.darkBg} />
                    </View>
                    <View style={styles.startButtonText}>
                      <Text style={styles.startButtonCaption} numberOfLines={1} adjustsFontSizeToFit>
                        {texts.journeyCaption || "SUA JORNADA DE CONHECIMENTO"}
                      </Text>
                      <Text style={styles.startButtonTitle} numberOfLines={1} adjustsFontSizeToFit>
                        {texts.journeyStart || "COMEÇA AQUI"}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              </Animated.View>
              <View pointerEvents="none" style={styles.heroBorder} />
            </View>
          </View>
          <View style={styles.hero}>
            <Image
              source={require("../../assets/images/logodiamond.png")}
              style={{ width: 38, height: 38 }}
              resizeMode="contain"
            />
            <Text style={styles.headerTitle}>{texts.screenTitle}</Text>
          </View>

          <View style={styles.playerBox}>
            <VideoView
              player={player}
              style={styles.videoPlayer}
              contentFit="contain"
              surfaceType="textureView"
              allowsFullscreen
              allowsPictureInPicture
              nativeControls={playing}
            />
            {!playing && (
              <TouchableOpacity
                style={styles.poster}
                onPress={handleWatch}
                activeOpacity={0.9}
              >
                <Image
                  source={COVER}
                  style={styles.coverImage}
                  resizeMode="cover"
                />
                <View style={styles.bigPlay}>
                  <Ionicons name="play" size={36} color={PALETTE.darkBg} />
                </View>
              </TouchableOpacity>
            )}
            {playing && (
              <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
                <Ionicons name="close-circle" size={30} color="#FFF" />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.featuredHeading}>
            <Ionicons name="flame" size={18} color={PALETTE.gold} />
            <Text style={styles.sectionTitle}>{texts.featuredCourse}</Text>
          </View>

          <Animated.View style={[styles.featuredShadow, { transform: [{ scale: featuredScale }] }]}>
            <TouchableOpacity
              style={[styles.featuredCard, playing && styles.courseCardActive]}
              onPress={handleWatch}
              onPressIn={() => animateFeatured(0.97)}
              onPressOut={() => animateFeatured(1)}
              activeOpacity={0.9}
              accessibilityRole="button"
              accessibilityLabel={`${texts.watchNow}: ${texts.nextLevelTitle}`}
            >
              <View style={styles.featuredImage}>
                <Image source={COVER} style={styles.coverImage} resizeMode="cover" />
                <View style={styles.thumbPlay}>
                  <Ionicons name="play" size={18} color={PALETTE.darkBg} />
                </View>
              </View>
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredTitle}>{texts.nextLevelTitle}</Text>
                <Text style={styles.featuredSubtitle}>{VIDEO_TITLE}</Text>
                <View style={styles.featuredPlayBtn}>
                  <Ionicons name="play" size={16} color={PALETTE.darkBg} />
                  <Text style={styles.featuredPlayText}>{texts.watchNow}</Text>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
          <TouchableOpacity
            style={[styles.courseCard, styles.libraryCard]}
            onPress={openCoursesLibrary}
            activeOpacity={0.88}
          >
            <View style={styles.cardThumb}>
              <Ionicons name="library" size={32} color={PALETTE.primary} />
            </View>
            <View style={styles.courseInfo}>
              <Text style={styles.catText}>{texts.libraryCategory || "CURSOS"}</Text>
              <Text style={styles.courseTitle}>{texts.libraryTitle || "Biblioteca de Aulas"}</Text>
              <Text style={styles.libraryDescription}>
                {texts.libraryDescription || "Acesse todas as aulas, treinamentos e materiais da ProWay Academy"}
              </Text>
              <View style={styles.playBtn}>
                <Ionicons name="arrow-forward" size={16} color="#FFF" />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#04142E" },
  content: { padding: 16, alignItems: "center", flexGrow: 1 },
  column: { width: "100%", maxWidth: 900 },
  progressGreeting: { color: "#FFF", fontSize: 22, fontWeight: "900", marginBottom: 12 },
  progressCard: {
    padding: 18,
    marginBottom: 20,
    borderRadius: 18,
    backgroundColor: "#061a37",
    borderWidth: 1,
    borderColor: "rgba(44,148,188,0.6)",
    shadowColor: PALETTE.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  progressExample: { color: PALETTE.softGray, fontSize: 10, fontWeight: "800", letterSpacing: 1, marginBottom: 12 },
  progressLevelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  progressLevelInfo: { flex: 1 },
  progressLabel: { color: PALETTE.softGray, fontSize: 12, fontWeight: "600" },
  progressLevel: { color: "#FFF", fontSize: 20, fontWeight: "900", marginTop: 4 },
  progressBarHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 16, marginBottom: 8 },
  progressPercent: { color: PALETTE.gold, fontSize: 14, fontWeight: "900" },
  progressTrack: { height: 9, borderRadius: 5, backgroundColor: "rgba(188,220,244,0.2)", overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 5, backgroundColor: PALETTE.primary },
  progressAchievement: { flexDirection: "row", alignItems: "center", marginTop: 16 },
  progressAchievementText: { marginLeft: 10, flex: 1 },
  progressAchievementTitle: { color: "#FFF", fontSize: 14, fontWeight: "800", marginTop: 3 },
  heroCard: {
    marginBottom: 20,
    borderRadius: 18,
    backgroundColor: PALETTE.darkBg,
    shadowColor: PALETTE.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 10,
  },
  heroBanner: {
    width: "100%",
    aspectRatio: 1365 / 768,
    borderRadius: 18,
    overflow: "hidden",
  },
  heroContent: { width: "100%", height: "100%" },
  heroImage: { width: "100%", height: "100%" },
  heroBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.65)",
  },
  startButton: {
    position: "absolute",
    left: "3.7%",
    top: "77.3%",
    width: "50%",
    height: "18.5%",
  },
  startButtonTouchable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 50,
    borderWidth: 2,
    borderColor: PALETTE.gold,
    backgroundColor: "#061a37",
    overflow: "hidden",
  },
  startButtonIcon: {
    height: "100%",
    aspectRatio: 1,
    borderRadius: 50,
    backgroundColor: PALETTE.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  startButtonText: { flex: 1, alignItems: "center", paddingHorizontal: 2 },
  startButtonCaption: { color: "#FFF", fontSize: 12, fontWeight: "900" },
  startButtonTitle: { color: PALETTE.gold, fontSize: 15, fontWeight: "900" },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: PALETTE.darkBg,
    borderWidth: 1,
    borderColor: PALETTE.gold,
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
    flexShrink: 1,
  },
  playerBox: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#000",
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 22,
  },
  videoPlayer: { width: "100%", height: "100%" },
  poster: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: PALETTE.darkBg,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    zIndex: 5,
    elevation: 5,
  },
  coverImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  thumbPlay: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: PALETTE.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 2,
  },
  bigPlay: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: PALETTE.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 4,
    marginBottom: 10,
  },
  posterTitle: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 99,
    elevation: 10,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
  },
  sectionTitle: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1,
  },
  featuredHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  featuredShadow: {
    borderRadius: 16,
    backgroundColor: PALETTE.darkBg,
    shadowColor: PALETTE.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  featuredCard: {
    overflow: "hidden",
    borderRadius: 16,
    backgroundColor: PALETTE.darkBg,
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.45)",
  },
  featuredImage: {
    width: "100%",
    aspectRatio: 16 / 9,
    alignItems: "center",
    justifyContent: "center",
  },
  featuredInfo: { padding: 16, alignItems: "flex-start" },
  featuredTitle: { color: "#FFF", fontSize: 18, fontWeight: "900" },
  featuredSubtitle: { color: PALETTE.softGray, fontSize: 14, marginTop: 4 },
  featuredPlayBtn: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 44,
    marginTop: 14,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: PALETTE.gold,
  },
  featuredPlayText: { color: PALETTE.darkBg, fontSize: 14, fontWeight: "900", marginLeft: 8 },
  courseCard: {
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    borderRadius: 16,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  courseCardActive: { borderColor: PALETTE.gold },
  libraryCard: { marginTop: 15 },
  libraryDescription: { color: theme.isDark ? PALETTE.softGray : "#4d6478", fontSize: 12, marginTop: 4 },
  cardThumb: {
    width: "36%",
    aspectRatio: 16 / 9,
    backgroundColor: PALETTE.darkBg,
    justifyContent: "center",
    alignItems: "center",
  },
  courseInfo: { flex: 1, padding: 12 },
  catText: {
    color: PALETTE.primary,
    fontSize: 9,
    fontWeight: "900",
    marginBottom: 4,
  },
  courseTitle: { color: theme.text, fontSize: 15, fontWeight: "bold" },
  playBtn: {
    alignSelf: "flex-start",
    flexDirection: "row",
    minHeight: 34,
    backgroundColor: PALETTE.primary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 14,
    marginTop: 10,
  },
});
