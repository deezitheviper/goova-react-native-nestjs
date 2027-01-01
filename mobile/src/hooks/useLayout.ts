import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Responsive layout flags
// wide is the Iphone Duo inner display (book-style foldable, wider than tall) and also
// covers android/ tablets and landscape. in the wide mode the design:
// - floats the ride sheet on the left (384pt) beside the map,
// - centers stack screens as a 620pt card and scroll content at <= 660pt.
// - floats bottom sheets as 530pt cards, the toast at 440pt and the tab bar at 540pt,
// - shows eats restaurants in a 3-column grid.
// `short` is a short viewport  (the Duo's folded 5.4" outer display, landscape phones)


export function useLayout(){
    const {width, height} = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const wide = width >= 700 && width >= height * 1.05;
    const short = height < 700;
    return {
        width,height,insets,wide, short,
        // width for centered columns
        contentWidth: wide ? Math.min(660, width-48) : width,
        // width for floating sheets
        sheetWidth: wide ? Math.min(520, width - 32): width,
        // width of pushed stack screen
        stackWidth: wide ? Math.min(620, width - 48): width
    }
}
