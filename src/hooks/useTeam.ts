import { useQuery } from "@tanstack/react-query";
import { roles, type Division } from "../data/teams";

type RandomUser = {
  login: { uuid: string };
  name: { first: string; last: string };
  picture: { large: string };
  location: { city: string; country: string };
  email: string;
};

export type Member = {
  id: string;
  name: string;
  photo: string;
  city: string;
  email: string;
  role: string;
  division: Division;
  bio: string;
};

const API_URL = `https://randomuser.me/api/?results=${roles.length}&seed=skena&inc=login,name,picture,location,email`;

async function fetchTeam(): Promise<Member[]> {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: { results: RandomUser[] } = await response.json();

  return data.results.map((user, i) => ({
    id: user.login.uuid,
    name: `${user.name.first} ${user.name.last}`,
    photo: user.picture.large,
    city: `${user.location.city}, ${user.location.country}`,
    email: user.email,
    role: roles[i].title,
    division: roles[i].division,
    bio: roles[i].bio,
  }));
}

export function useTeam() {
  return useQuery({
    queryKey: ["team"],
    queryFn: fetchTeam,
  });
}
