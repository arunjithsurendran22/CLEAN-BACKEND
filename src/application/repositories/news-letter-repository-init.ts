import NewsLetterEntity from "../../entities/news-letter-entity";

const newsLetterRepositoryInt = (repository: any) => {
    /**
     * Add a new item to the cart
     * @param {CartEntity} cartEntity - The cart entity to be added
     * @returns {Promise<CartEntity>}
     */
    const addNewsLetter = (newsLetterEntity: NewsLetterEntity): Promise<NewsLetterEntity> => {
      return repository.addNewsLetterItem(newsLetterEntity);
    };
  
    const findNewsLetterItem = (email: string): Promise<NewsLetterEntity> => {
      return repository.findOneItem(email);
    };

    return {
        addNewsLetter,
        findNewsLetterItem
    }
}

export default newsLetterRepositoryInt;