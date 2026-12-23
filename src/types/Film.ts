export interface Film {
  id: number;
  title: string;
  type: string;
  des: string;
  image: string;
}

export interface Epis {
  id: number;
  epsNum: string;
  epsTit: string;
  platform: string;
  link: string;
  status: boolean;
}
