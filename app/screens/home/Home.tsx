import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import {UseGetOpenAppConfig, UseGetOpenServices} from "../../services";
import {useEffect, useState} from "react";
import {AppPermissions} from "../../utils";
import {AppHeader, AppModal, AppText, ErrorState} from "../../components";
import {Feather} from "@react-native-vector-icons/feather";
import {TicketForm, TicketMultiForm} from "../index.ts";
import {ItemType} from "../../types";
import {Colors} from "../../constants";
import HomeMulti from "./HomeMulti.tsx";

const itemBgs = [
    "#134e4a",
    "#312e81",
]

const Home = () => {
    const [showMenu, setShowMenu] = useState<boolean>(false);
    const [selectedItem, setSelectedItem] = useState<ItemType | null>(null);
    const [modalVisible, setModalVisible] = useState<boolean>(false)
    const colors = Colors["light"]
    const {
        isPending: isGettingServices,
        data: services,
        refetch: reGetServices,
    } = UseGetOpenServices()

    const {
        isPending: isGettingPrinterName,
        data: printerName,
        refetch: reGetPrinterName,
    } = UseGetOpenAppConfig({key: "printer_name"})

    useEffect(() => {
        const subscribe = async () => await AppPermissions.requestBluetoothPermissions();
        subscribe()
    }, []);

    const ItemPress = (item: ItemType) => {
        setSelectedItem(item)
        setTimeout(() => setModalVisible(true), 200)
    }

    const renderItem = (item: any, index: number) => {
        return (
            <View style={{flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10}}>
                <TouchableOpacity
                    style={[styles.itemContainer, {backgroundColor: itemBgs[index]}]}
                    onPress={() => ItemPress(item)}
                >
                    <View style={styles.itemIconContainer}>
                        <Feather name="bookmark" style={{fontSize: 20, color: itemBgs[index]}}/>
                    </View>
                    <AppText
                        text={item.title}
                        color="#FFF"
                        style={{fontSize: 17, fontWeight: "900", textTransform: "uppercase"}}
                    />
                </TouchableOpacity>
            </View>
        )
    }

    const renderView = () => {
        if (isGettingServices || isGettingPrinterName) return <ActivityIndicator size="large"/>
        if (services?.responseData?.data?.length) {
            return (
                <View style={{width: "100%"}}>
                    <AppText
                        text="Générer un Ticket"
                        style={{
                            fontSize: 21,
                            fontWeight: "900",
                            textTransform: "uppercase",
                            textAlign: "center",
                            paddingBottom: 20
                        }}
                    />
                    <FlatList
                        data={services?.responseData?.data}
                        keyExtractor={(item) => item?.id?.toString()}
                        renderItem={({item, index}) => renderItem(item, index)}
                        contentContainerStyle={{
                            paddingBottom: 100,
                            paddingHorizontal: 10,
                        }}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={isGettingServices || isGettingPrinterName}
                                onRefresh={async () => {
                                    await reGetServices()
                                    await reGetPrinterName()
                                }}
                            />
                        }
                    />
                </View>
            )
        } else return <ErrorState
            message="Error"
            onReload={async () => {
                await reGetServices()
                await reGetPrinterName()
            }}/>
    }


    console.log("printerName?.responseData?.data?", printerName?.responseData?.data)

    return (
        <View style={{flex: 1}}>
            <AppHeader
                showBackIcon={false}
                title="MONAMA - ZELA"
                //LeftIcon={<Feather name="menu" size={40} color={colors.white}/>}
                //onLeftPress={() => setShowMenu(prev => !prev)}
            />
            <View style={styles.container}>
                {renderView()}
            </View>

            <AppModal
                modalHeight="80%"
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                children={
                    <>
                        <TicketForm
                            printerName={printerName?.responseData?.data?.value || ""}
                            onFish={() => setModalVisible(false)}
                            ticketType={selectedItem}/>
                    </>
                }
            />

            {/*{showMenu ? <View style={{*/}
            {/*    height: 700,*/}
            {/*    width: "50%",*/}
            {/*    zIndex: 12,*/}
            {/*    position: "absolute",*/}
            {/*    left: 0,*/}
            {/*    top: 80,*/}
            {/*    backgroundColor: "white"*/}
            {/*}}>*/}
            {/*    <HomeMulti/>*/}
            {/*</View> : null}*/}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    itemContainer: {
        width: "90%",
        paddingVertical: 15,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginBottom: 20,
        borderRadius: 10
    },
    itemIconContainer: {
        backgroundColor: "#FFFFFF",
        width: 50,
        height: 50,
        borderRadius: 80,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15
    }
})

export default Home