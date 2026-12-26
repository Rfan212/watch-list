export interface Epis {
  id: number;
  season: string;
  epsNum: string;
  epsTit: string;
  link: string;
  status: boolean;
}

export interface Film {
  id: number;
  title: string;
  type: string;
  genre: string;
  des: string;
  image: string;
  episodes: Epis[];
}
