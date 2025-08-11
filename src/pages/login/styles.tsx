import { Dimensions, StyleSheet } from "react-native";
import { themas } from "../../global/themes";


export const style = StyleSheet.create({

    container:{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxTop:{
        height: Dimensions.get('window').height/3,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxMid:{
        height: Dimensions.get('window').height/4,
        width: '100%',
        paddingHorizontal: 37,
    },
    boxBottom:{
        height: Dimensions.get('window').height/3,
        width: '100%',
        alignItems: 'center',
        
    },
    logo:{
        width: 130,
        height: 130,
    },
    text:{
        fontWeight: 'bold',
        marginTop: 40,
        fontSize: 25,
    },
    titleInput:{
        marginLeft: 5,
        color: themas.colors.gray,
        marginTop: 20,
    },
    boxInput:{
        width:'100%',
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        backgroundColor: themas.colors.lightGray,
        borderColor: themas.colors.lightGray,
    },
    input:{
        height:'100%',
        width: '90%',
        borderRadius: 40,
    },
    button:{
        width: 200,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
        backgroundColor: themas.colors.primary,
        borderRadius: 40,
        shadowColor: "#000",
        shadowOffset: {
	        width: 0,
	        height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,

        elevation: 8,
    },
    textButton:{
        fontSize: 16,
        color: '#ffff',
        fontWeight: 'bold',  
    },
    textBotton:{
        fontSize: 16,
        color: themas.colors.gray,
    },

})