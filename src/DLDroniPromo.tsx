import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import React from "react";

// Brand colors from dldroni.it
const colors = {
  primaryBlue: "#1E5AA8",
  darkBlue: "#0a1628",
  lightBlue: "#3498db",
  white: "#ffffff",
  gray: "#a0aec0",
  accentBlue: "#2980b9",
};

// Drone SVG component
const DroneSVG: React.FC<{ scale?: number; color?: string }> = ({
  scale = 1,
  color = colors.white,
}) => (
  <svg
    width={120 * scale}
    height={80 * scale}
    viewBox="0 0 120 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Drone body */}
    <ellipse cx="60" cy="40" rx="20" ry="10" fill={color} />
    {/* Arms */}
    <line x1="40" y1="40" x2="15" y2="25" stroke={color} strokeWidth="4" />
    <line x1="80" y1="40" x2="105" y2="25" stroke={color} strokeWidth="4" />
    <line x1="40" y1="40" x2="15" y2="55" stroke={color} strokeWidth="4" />
    <line x1="80" y1="40" x2="105" y2="55" stroke={color} strokeWidth="4" />
    {/* Propellers */}
    <ellipse cx="15" cy="25" rx="12" ry="4" fill={color} opacity="0.7" />
    <ellipse cx="105" cy="25" rx="12" ry="4" fill={color} opacity="0.7" />
    <ellipse cx="15" cy="55" rx="12" ry="4" fill={color} opacity="0.7" />
    <ellipse cx="105" cy="55" rx="12" ry="4" fill={color} opacity="0.7" />
    {/* Camera */}
    <circle cx="60" cy="50" r="6" fill={colors.lightBlue} />
  </svg>
);

// Animated background with gradient
const AnimatedBackground: React.FC = () => {
  const frame = useCurrentFrame();

  const gradientPosition = interpolate(frame, [0, 900], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + gradientPosition * 0.5}deg,
          ${colors.darkBlue} 0%,
          ${colors.primaryBlue} 50%,
          ${colors.darkBlue} 100%)`,
      }}
    />
  );
};

// Grid pattern overlay
const GridOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 0.1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
      }}
    />
  );
};

// Intro Scene (0-5 seconds = frames 0-150)
const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const droneY = interpolate(frame, [0, 60, 90, 150], [-200, 400, 350, 400], {
    extrapolateRight: "clamp",
  });

  const droneX = interpolate(frame, [0, 60, 150], [800, 480, 480], {
    extrapolateRight: "clamp",
  });

  const droneRotation = interpolate(frame, [0, 60], [-15, 0], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const subtitleOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {/* Animated drone */}
      <div
        style={{
          position: "absolute",
          left: droneX,
          top: droneY,
          transform: `rotate(${droneRotation}deg)`,
        }}
      >
        <DroneSVG scale={1.5} />
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 700,
          transform: `translateY(${(1 - titleY) * 50}px)`,
          opacity: titleOpacity,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 90,
            fontWeight: 800,
            color: colors.white,
            fontFamily: "Arial, sans-serif",
            margin: 0,
            letterSpacing: "-2px",
          }}
        >
          DL DRONI
        </h1>
        <div
          style={{
            fontSize: 36,
            fontWeight: 300,
            color: colors.lightBlue,
            fontFamily: "Arial, sans-serif",
            marginTop: 10,
            letterSpacing: "8px",
            opacity: subtitleOpacity,
          }}
        >
          S R L
        </div>
      </div>

      {/* Tagline tease */}
      <div
        style={{
          position: "absolute",
          bottom: 300,
          opacity: subtitleOpacity,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 28,
            color: colors.gray,
            fontFamily: "Arial, sans-serif",
            margin: 0,
          }}
        >
          Droni al tuo servizio
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Tagline Scene (5-10 seconds = frames 150-300)
const TaglineScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const line2Opacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  const line3Opacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateRight: "clamp",
  });

  const highlightScale = spring({
    frame: frame - 90,
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 60,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontSize: 42,
            color: colors.gray,
            fontFamily: "Arial, sans-serif",
            margin: 0,
            opacity: line1Opacity,
            marginBottom: 20,
          }}
        >
          LA STRADA PER LE TUE
        </p>
        <p
          style={{
            fontSize: 56,
            color: colors.white,
            fontFamily: "Arial, sans-serif",
            fontWeight: 700,
            margin: 0,
            opacity: line2Opacity,
            marginBottom: 20,
          }}
        >
          SOLUZIONI INTELLIGENTI
        </p>
        <p
          style={{
            fontSize: 64,
            color: colors.lightBlue,
            fontFamily: "Arial, sans-serif",
            fontWeight: 800,
            margin: 0,
            opacity: line3Opacity,
            transform: `scale(${0.8 + highlightScale * 0.2})`,
          }}
        >
          INIZIA QUI
        </p>
      </div>

      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          width: interpolate(frame, [90, 120], [0, 200], {
            extrapolateRight: "clamp",
          }),
          height: 4,
          backgroundColor: colors.primaryBlue,
        }}
      />
    </AbsoluteFill>
  );
};

// Service Card Component
const ServiceCard: React.FC<{
  number: string;
  title: string;
  delay: number;
}> = ({ number, title, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const opacity = interpolate(frame - delay, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${(1 - slideIn) * 200}px)`,
        backgroundColor: "rgba(30, 90, 168, 0.3)",
        borderRadius: 20,
        padding: 40,
        marginBottom: 30,
        borderLeft: `6px solid ${colors.lightBlue}`,
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 20,
        }}
      >
        <span
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: colors.lightBlue,
            fontFamily: "Arial, sans-serif",
            lineHeight: 1,
            opacity: 0.5,
          }}
        >
          {number}
        </span>
        <p
          style={{
            fontSize: 32,
            color: colors.white,
            fontFamily: "Arial, sans-serif",
            fontWeight: 500,
            margin: 0,
            lineHeight: 1.3,
            flex: 1,
          }}
        >
          {title}
        </p>
      </div>
    </div>
  );
};

// Services Scene (10-25 seconds = frames 300-750)
const ServicesScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const services = [
    {
      number: "01",
      title: "SPERIMENTAZIONI AERONAUTICHE PER AUTORIZZAZIONI ENAC",
      delay: 30,
    },
    {
      number: "02",
      title: "AUTORIZZAZIONI OPERATIVE CON BVLOS/PORA (EASA)",
      delay: 90,
    },
    {
      number: "03",
      title: "OPERAZIONI CON DRONI IN CITTÀ E AREE PORTUALI",
      delay: 150,
    },
    {
      number: "04",
      title: "RILIEVO TOPOGRAFICO CON DRONE",
      delay: 210,
    },
  ];

  // Pulsating drone in background
  const droneOpacity = interpolate(frame, [0, 450], [0.1, 0.3], {
    extrapolateRight: "clamp",
  });

  const droneY = interpolate(frame, [0, 450], [1600, 1400], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: 60 }}>
      {/* Background drone */}
      <div
        style={{
          position: "absolute",
          right: -50,
          top: droneY,
          opacity: droneOpacity,
          transform: "scale(3)",
        }}
      >
        <DroneSVG color={colors.primaryBlue} />
      </div>

      {/* Section title */}
      <div
        style={{
          marginTop: 100,
          marginBottom: 60,
          opacity: titleOpacity,
        }}
      >
        <p
          style={{
            fontSize: 28,
            color: colors.lightBlue,
            fontFamily: "Arial, sans-serif",
            fontWeight: 500,
            margin: 0,
            letterSpacing: "4px",
          }}
        >
          I NOSTRI SERVIZI
        </p>
        <div
          style={{
            width: 80,
            height: 4,
            backgroundColor: colors.lightBlue,
            marginTop: 15,
          }}
        />
      </div>

      {/* Service cards */}
      <div style={{ marginTop: 40 }}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            number={service.number}
            title={service.title}
            delay={service.delay}
          />
        ))}
      </div>

      {/* Taylor-made badge */}
      {frame > 300 && (
        <div
          style={{
            position: "absolute",
            bottom: 150,
            left: 60,
            right: 60,
            textAlign: "center",
            opacity: interpolate(frame, [300, 330], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <p
            style={{
              fontSize: 26,
              color: colors.gray,
              fontFamily: "Arial, sans-serif",
              fontStyle: "italic",
            }}
          >
            Soluzioni Taylor-Made
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};

// CTA Scene (25-30 seconds = frames 750-900)
const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 60 },
  });

  const textOpacity = interpolate(frame, [30, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  const urlScale = spring({
    frame: frame - 60,
    fps,
    config: { damping: 8, stiffness: 50 },
  });

  const pulseOpacity = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.5, 1, 0.5],
    {}
  );

  // Animated particles/dots
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: Math.sin(i * 0.5 + frame * 0.02) * 400 + 540,
    y: Math.cos(i * 0.3 + frame * 0.015) * 800 + 960,
    size: 4 + Math.sin(i) * 2,
    opacity: 0.1 + Math.sin(i + frame * 0.05) * 0.1,
  }));

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background: `radial-gradient(ellipse at center, ${colors.primaryBlue}40 0%, ${colors.darkBlue} 70%)`,
      }}
    >
      {/* Animated particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: colors.lightBlue,
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Main content */}
      <div
        style={{
          textAlign: "center",
          transform: `scale(${logoScale})`,
        }}
      >
        {/* Drone icon */}
        <div style={{ marginBottom: 40 }}>
          <DroneSVG scale={2} />
        </div>

        {/* Company name */}
        <h1
          style={{
            fontSize: 100,
            fontWeight: 800,
            color: colors.white,
            fontFamily: "Arial, sans-serif",
            margin: 0,
            letterSpacing: "-3px",
          }}
        >
          DL DRONI
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: 32,
            color: colors.gray,
            fontFamily: "Arial, sans-serif",
            margin: "30px 0",
            opacity: textOpacity,
          }}
        >
          Il futuro è nei cieli
        </p>

        {/* Website URL */}
        <div
          style={{
            marginTop: 80,
            opacity: textOpacity,
            transform: `scale(${0.5 + urlScale * 0.5})`,
          }}
        >
          <div
            style={{
              backgroundColor: colors.white,
              borderRadius: 50,
              padding: "25px 60px",
              display: "inline-block",
              boxShadow: `0 0 ${40 * pulseOpacity}px ${colors.lightBlue}`,
            }}
          >
            <span
              style={{
                fontSize: 44,
                fontWeight: 700,
                color: colors.primaryBlue,
                fontFamily: "Arial, sans-serif",
                letterSpacing: "1px",
              }}
            >
              dldroni.it
            </span>
          </div>
        </div>

        {/* Call to action */}
        <p
          style={{
            fontSize: 28,
            color: colors.lightBlue,
            fontFamily: "Arial, sans-serif",
            marginTop: 50,
            opacity: interpolate(frame, [90, 120], [0, pulseOpacity], {
              extrapolateRight: "clamp",
            }),
            letterSpacing: "2px",
          }}
        >
          SCOPRI DI PIÙ →
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Main Video Component
export const DLDroniPromo: React.FC = () => {
  return (
    <AbsoluteFill>
      <AnimatedBackground />
      <GridOverlay />

      {/* Intro: 0-5 seconds (frames 0-150) */}
      <Sequence from={0} durationInFrames={150}>
        <IntroScene />
      </Sequence>

      {/* Tagline: 5-10 seconds (frames 150-300) */}
      <Sequence from={150} durationInFrames={150}>
        <TaglineScene />
      </Sequence>

      {/* Services: 10-25 seconds (frames 300-750) */}
      <Sequence from={300} durationInFrames={450}>
        <ServicesScene />
      </Sequence>

      {/* CTA: 25-30 seconds (frames 750-900) */}
      <Sequence from={750} durationInFrames={150}>
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
