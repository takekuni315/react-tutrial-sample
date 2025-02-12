export const ColorfulMessage = (props) => {
    // eslint-disable-next-line react/prop-types
    const {color, children} = props; // オブジェクトの分割代入することでprops.colorとprops.childrenを省略できる。例えばprops.colorをcolorとして受け取る。
    const contentStyleA = {
        color,
        fontSize: "20px"
    }
    return(
        <p style={contentStyleA}>{children}</p> // タグで囲った要素をchildrenとして受け取ることができる。

    )
}