import { DEFAULT_VOTE_PRICE } from "../constants/voting";

export const moneyToVotes = (money: number) => {
    return Math.round(money / DEFAULT_VOTE_PRICE);
};

export const votesToMoney = (votes: number) => {
    return votes * DEFAULT_VOTE_PRICE;
};