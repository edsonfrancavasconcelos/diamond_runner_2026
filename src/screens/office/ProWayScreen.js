// Autor: Edson Vasconcelos | Diamond Runner 2026 | WayPro — experiência de streaming
import { Ionicons } from "@expo/vector-icons";
import { VideoView, useVideoPlayer } from "expo-video";
import { useEffect, useState } from "react";
import {
    Alert,
    Animated,
    Image,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useTheme } from "../../i18n/context/ThemeContext";
import { useTexts } from "../../i18n/hooks/useTexts";

const videoPrincipal = require("../../assets/videos/DIAMONDRUNNER_UP1.mp4");

const PALETTE = {
  primary: "#2c94bc",
  gold: "#FFD700",
  darkBg: "#0c3c74",
  softGray: "#a4bccc",
};

const VIDEO_TITLE = "Diamond Runner";
const COVER = require("../../assets/images/capa_video_1.jpg");
const WAYPRO_COVER = require("../../assets/images/waypro_cover.png");

export default function ProWayScreen() {
  const { theme, isDark } = useTheme();
  const texts = useTexts("proway");
  const styles = createStyles(theme);

  const [playing, setPlaying] = useState(false);
  const [heroScale] = useState(() => new Animated.Value(1));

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

  const handleClose = () => {
    player.pause();
    player.currentTime = 0;
    setPlaying(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.column}>
          <Animated.View style={[styles.heroBanner, { transform: [{ scale: heroScale }] }]}>
            <Image source={WAYPRO_COVER} style={styles.heroImage} resizeMode="cover" />
            <TouchableOpacity
              style={styles.startButton}
              onPress={handleStartJourney}
              onPressIn={() => animateHero(0.95)}
              onPressOut={() => animateHero(1)}
              activeOpacity={1}
              hitSlop={{ top: 8, right: 8, bottom: 8, left: 8 }}
              accessibilityRole="button"
              accessibilityLabel={texts.libraryTitle || "Biblioteca de Aulas"}
            />
          </Animated.View>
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

          <Text style={styles.sectionTitle}>{texts.featured}</Text>

          <TouchableOpacity
            style={[styles.courseCard, playing && styles.courseCardActive]}
            onPress={handleWatch}
            activeOpacity={0.88}
          >
            <View style={styles.cardThumb}>
              <Image
                source={COVER}
                style={styles.coverImage}
                resizeMode="cover"
              />
              <View style={styles.thumbPlay}>
                <Ionicons name="play" size={18} color={PALETTE.darkBg} />
              </View>
            </View>
            <View style={styles.courseInfo}>
              <Text style={styles.catText}>{texts.featuredVideo}</Text>
              <Text style={styles.courseTitle} numberOfLines={2}>
                {VIDEO_TITLE}
              </Text>
              <View style={styles.playBtn}>
                <Ionicons name="play" size={14} color="#FFF" />
                <Text style={styles.playBtnText}>{texts.watch}</Text>
              </View>
            </View>
          </TouchableOpacity>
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
  content: { padding: 16, alignItems: "center", flexGrow: 1 },
  column: { width: "100%", maxWidth: 900 },
  heroBanner: {
    width: "100%",
    aspectRatio: 1365 / 768,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14,
  },
  heroImage: { width: "100%", height: "100%" },
  startButton: {
    position: "absolute",
    left: "3.7%",
    top: "77.3%",
    width: "50%",
    height: "18.5%",
  },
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
    color: theme.text,
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 12,
    letterSpacing: 1,
  },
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
  libraryDescription: { color: PALETTE.softGray, fontSize: 12, marginTop: 4 },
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
  playBtnText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "800",
    marginLeft: 6,
  },
});
