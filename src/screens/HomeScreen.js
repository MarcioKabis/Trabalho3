import React from "react";
import{ View,Text,StyleSheet,TouchableOpacity} from "react-native"

export default function HomeScreen({navigation}){
    return(
        <View style={styles.container}>
            <Text  style={styles.title}>{'   '}Este aplicativo foi desenvolvido como atividade para prática de navegação entre telas no React Native.</Text>

            <TouchableOpacity
                style={styles.styleButtom}
                onPress={()=>navigation.navigate("Cadastro")}
            >
                <Text style={styles.buttomText}>Cadastro</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.styleButtom}
                onPress={()=>navigation.navigate("Detalhes")}
            >
                <Text style={styles.buttomText}>Detalhes</Text>
            </TouchableOpacity>

        </View>

    );
}

const styles= StyleSheet.create({
    container:{
        flex: 1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#f0f0f0'
    },
    title:{
        fontSize: 25,
        marginBottom:40,
        margin:'15%',
        textAlign:'justify'
        
    },
    styleButtom:{
        backgroundColor:"#0078FF",
        padding: 15,
        borderRadius:12,
        width:'80%',
        alignItems:'center',
        marginBottom: 20
    },
    buttomText:{
        color: '@fff',
        fontSize:18,
        fontWeight:'bold'
    }
})