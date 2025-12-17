import { Button, Container, HStack } from "@chakra-ui/react"
import { Link } from "react-router-dom";
import { PlusSquareIcon } from "@chakra-ui/icons";
import { Text } from "@chakra-ui/react";


export const Navbar = () => {
  return <Container maxW={"1140px"} px={4}>
    <flex
        h={6}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
            base:"column",
            sm:"row"
        }}
    >
        <Text
            fontSize={{ base:"22", sm:"28" }}
            fontWeight={"bold"}
            textTransform={"uppercase"}
            textAlign={"Center"}
            bgGradient={"linear(to-r, cyan.400,blue.500)"}
            bgClip={"text"}
        >
               <Link to={"/"}>Product Store </Link>

        </Text>
     <HStack spacing={2} alignItems={"center"}>
        <Link to={"/create"}>
        <Button>
            <PlusSquareIcon fontSize={20}/>
        </Button>
        </Link>
        <Button></Button>

     </HStack>
        
    </flex>
  </Container>
};
export default Navbar;
