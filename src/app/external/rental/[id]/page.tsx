"use client"
import GetRental from "@/components/kisok/getRental";
import { Flex, Text } from "@chakra-ui/react";

export default function ExternalRental() {
    return(
        <Flex w={"full"} justifyContent={"start"} flexDir={"column"} gap={"6"} alignItems={"start"} p={"6"} >
            <Text fontSize={"20px"} fontWeight={"600"} >Rental</Text>
            <GetRental myrental={true} />
        </Flex>
    )
}