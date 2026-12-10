declare module 'lottie-web/build/player/lottie_svg.min.js' {
  interface LottieSvgPlayer {
    loadAnimation(params: {
      container: Element;
      renderer?: 'svg' | 'canvas' | 'html';
      loop?: boolean | number;
      autoplay?: boolean;
      animationData?: Record<string, unknown>;
      path?: string;
      rendererSettings?: {
        preserveAspectRatio?: string;
      };
    }): {
      destroy: () => void;
    };
  }

  const lottie: LottieSvgPlayer;
  export default lottie;
}
