import React, { useState, useEffect } from "react";
import Web3Modal from "web3modal";
import { ethers } from "ethers";


//INTERNAL IMPORT 
import { CrowdFundingABI, CrowdFundingAddress } from "./contants";


//--FETCHING SMART CONTRACT 
// const fetchContract = (singerorProvider) => new ethers.Contract(CrowdFundingAddress, CrowdFundingABI, singerorProvider);
// ✅ Ethers v6 compatible
const fetchContract = (signerOrProvider) =>
    new ethers.Contract(
        CrowdFundingAddress,
        CrowdFundingABI,
        signerOrProvider
    );

export const CrowdFundingContext = React.createContext();

export const CrowdFundingProvider = ({ children }) => {
    const titleData = "Crowd Funding Contract";
    const [currentAccount, SetCurrentAccount] = useState("");

    const createCampaign = async (campaign) => {
        const { title, description, amount, deadline } = campaign;

        //1. Connect to wallet
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        // const provider = new ethers.provider.Web3Provider(connection);
        // const provider = new ethers.Web3Provider(connection); // ✅ Correct this 1st changes
        const provider = new ethers.BrowserProvider(connection); // Note: BrowserProvider instead of Web3Provider
        // const signer = provider.getSigner();
        const signer = await provider.getSigner();
        const contract = fetchContract(signer);


        //2. Get current account address
        const currentAddress = await signer.getAddress();
        SetCurrentAccount(currentAddress); // Update context state
        console.log("Currrent Account", currentAccount);

        //3.Prepare campaign data:-
        const weiAmount = ethers.parseUnits(amount, 18);
        const deadlineUnix = Math.floor(new Date(deadline).getTime() / 1000);


        //4. Send transaction
        try {
            // const transaction = await contract.createCampaign(
            //     currentAccount, //Owner
            //     title, //title
            //     description, //description
            //     // ethers.utils.parseUnits(amount, 18),
            //     ethers.parseUnits(amount, 18),//version 6
            //     new Date(deadline).getTime() //deadline
            // );

            //changes:-

            const transaction = await contract.createCampaign(
                currentAddress, // Use the freshly fetched address
                title,
                description,
                weiAmount,
                deadlineUnix,
                {
                    gasLimit: 300000 // Added gas limit to prevent failures
                }
            );

            await transaction.wait();

            // console.log("contract call sucess", transaction);
            console.log("Campaign created successfully:", transaction.hash);
            return { success: true, hash: transaction.hash };

        } catch (error) {
            console.error("Campaign creation failed:", error);

            // Improved error handling
            let errorMessage = "Failed to create campaign";
            if (error.code === "ACTION_REJECTED") {
                errorMessage = "Transaction rejected by user";
            } else if (error.message.includes("insufficient funds")) {
                errorMessage = "Insufficient funds for gas";
            }

        }

    };


    const getCampaigns = async () => {
        // const provider = new ethers.providers.JsonRpcProvider();
        const provider = new ethers.JsonRpcProvider();//version 6
        const contract = fetchContract(provider);

        const campaigns = await contract.getCampaigns();

        const parsedCampaings = campaigns.map((campaign, i) => ({
            owner: campaign.owner,
            title: campaign.title,
            description: campaign.description,
            // target: ethers.utils.formatEther(campaign.target.toString()),
            target: ethers.formatEther(campaign.target.toStrign()),//version 6
            // deadline: campaign.deadline.toNumber(),
            deadline: Number(campaign.deadline),//version 6
            // amountCollected: ethers.utils.formatEther(
            //     campaign.amountCollected.toString()
            // ),
            amountCollected: ethers.formatEther(
                campaign.amountCollected.toString()
            ),//version 6
            pId: i,
        }));

        return parsedCampaings;

    }

    const getUserCampaigns = async () => {
        // const provider = new ethers.providers.JsonRpcProvider();
        const provider = new ethers.JsonRpcProvider();
        const contract = fetchContract(provider);

        const allCampaigns = await contract.getCampaigns();

        const accounts = await window.ethereum.request({
            method: "eth_accounts",
        });
        const currentUser = accounts[0];

        const filteredCampaigns = allCampaigns.filter((campaign) =>
            campaign.owner === "0xf39Fd6e51aad88F6F4ce6aB8827279cffFB92266"
        );

        const userData = filteredCampaigns.map((campaign, i) => ({
            owner: campaign.owner,
            title: campaign.title,
            description: campaign.description,
            // target: ethers.utils.formatEther(campaign.target.toString()),
            target: ethers.formatEther(campaign.target.toString()),//version 6
            // deadline: campaign.deadline.toNumber(),
            deadline: Number(campaign.deadline),//version 6
            // amountCollected: ethers.utils.formatEther(
            //     campaign.amountCollected.toString()
            // ),
            amountCollected: ethers.formatEther(
                campaign.amountCollected.toString()
            ),//version 6
            pId: i,
        }));

        return userData;
    };


    const donate = async (pId, amount) => {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        // const provider = new ethers.providers.Web3Provider(connection);
        // const provider = new ethers.Web3Provider(connection);//this is 1st chnages 
        const provider = new ethers.BrowserProvider(connection); // Note: BrowserProvider instead of Web3Provider
        // const signer = provider.getSigner();
        const signer = await provider.getSigner();
        const contract = fetchContract(signer);

        const campaignData = await contract.donateToCampaign(pId, {
            // value: ethers.utils.parseEther(amount),
            value: ethers.parseEther(amount),//version 6
        });

        await campaignData.wait();
        location.reload();

        return campaignData;
    };

    const getDonations = async (pId) => {
        // const provider = new ethers.providers.JsonRpcProvider();
        const provider = new ethers.JsonRpcProvider();
        const contract = fetchContract(provider);

        const donations = await contract.getDonators(pId);
        const numberOfDonations = donations[0].length;

        const parseDonations = [];

        for (let i = 0; i < numberOfDonations; i++) {
            parseDonations.push({
                donator: donations[0][i],
                // donation: ethers.utils.formatEther(donations[1][i].toString()),
                donation: ethers.formatEther(donations[1][i].toString()),//version 6
            });
        }

        return parseDonations;
    };

    //---CHECK ID WALLER IS CONNECTED
    // const checkIfWalletConnected = async () => {
    //     try {
    //         if (!window.ethereum)
    //             console.log("MetaMask not detected - please install it");
    //             return setOpenError(true), setError("Install MetaMask");

    //         const accounts = await window.ethereum.request({
    //             method: "eth_accounts",
    //         });

    //         console.log("Accounts found on page load:", accounts);

    //         if (accounts.length) {
    //             SetCurrentAccount(accounts[0]);
    //             console.log("Connected account (on load):", accounts[0]);
    //         } else {
    //             console.log("No Account Found");
    //         }
    //     } catch (error) {
    //         console.log("Something wrong while connection to wallet");
    //     }
    // };
    const checkIfWalletConnected = async () => {
        // Wait for Ethereum injection
        if (typeof window === 'undefined' || !window.ethereum) {
            console.log("Ethereum object not available yet");
            return;
        }

        try {
            const accounts = await window.ethereum.request({ method: 'eth_accounts' });
            console.log("Found accounts:", accounts);

            if (accounts.length > 0) {
                SetCurrentAccount(accounts[0]);
                console.log("Connected account:", accounts[0]);
            } else {
                console.log("No accounts connected");
            }
        } catch (error) {
            console.error("Connection check error:", error);
        }
    };

    // useEffect(() => {
    //     checkIfWalletConnected();
    // }, []);
    // Add this useEffect for initialization
    useEffect(() => {
        const init = async () => {
            if (window.ethereum?.isConnected?.()) {
                await checkIfWalletConnected();
            }

            // Listen for account changes
            window.ethereum?.on('accountsChanged', (accounts) => {
                console.log("Accounts changed:", accounts);
                SetCurrentAccount(accounts[0] || "");
            });

            // Listen for chain changes
            window.ethereum?.on('chainChanged', () => {
                window.location.reload();
            });
        };

        init();

        return () => {
            window.ethereum?.removeListener('accountsChanged');
            window.ethereum?.removeListener('chainChanged');
        };
    }, []);

    //CONNECT WALLET FUNCTION
    const connectWallet = async () => {
        try {
            if (!window.ethereum) return console.log("Install Metamask");

            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts",
            });

            SetCurrentAccount(accounts[0]);
        } catch (error) {
            console.log("Error while connecting to wallet");
        }
    };

    return (
        <CrowdFundingContext.Provider
            value={{
                titleData,
                currentAccount,
                createCampaign,
                getCampaigns,
                getUserCampaigns,
                donate,
                getDonations,
                connectWallet,
            }}
        >
            {children}
        </CrowdFundingContext.Provider>
    );
};