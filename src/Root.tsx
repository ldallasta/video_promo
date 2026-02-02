import { Composition } from "remotion";
import { DLDroniPromo } from "./DLDroniPromo";

// 9:16 format for social media (vertical)
// 30 seconds at 30fps = 900 frames
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DLDroniPromo"
        component={DLDroniPromo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
