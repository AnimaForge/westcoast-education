export default class HttpClient {
  #baseUrl = 'http://localhost:3000';

  constructor(resource) {
    this.#baseUrl = `${this.#baseUrl}/${resource}`;
  }

  async getAll() {
    return await this.#getData(this.#baseUrl);
  }

  async getById(id) {
    return await this.#getData(`${this.#baseUrl}/${id}`);
  }

  async add(item) {
    return await this.#postData(this.#baseUrl, item);
  }

  async #getData(url) {
    try {
      const response = await fetch(url);

      if (response.ok) {
        return await response.json();
      } else {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      throw error;
    }
  }

  async #postData(url, data) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        return await response.json();
      } else {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      throw error;
    }
  }
}
