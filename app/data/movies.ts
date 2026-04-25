export type Sentiment = 'NO' | 'YES' | 'LOVE';

export interface Movie {
  id: string;
  title: string;
  genre: string[];
  runtime: string;
  synopsis: string;
  posterColor: string; // Used for UI gradient if no image
  posterUrl?: string;
  year: number;
}

export const mockMovies: Movie[] = [
  { id: 'm1', title: 'Dune: Part Two', genre: ['Sci-Fi', 'Action'], runtime: '2h 46m', synopsis: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.', posterColor: 'from-orange-900 to-amber-700', year: 2024 },
  { id: 'm2', title: 'Oppenheimer', genre: ['Biography', 'Drama'], runtime: '3h', synopsis: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', posterColor: 'from-orange-600 to-neutral-900', year: 2023 },
  { id: 'm3', title: 'Spider-Man: Across the Spider-Verse', genre: ['Animation', 'Action'], runtime: '2h 20m', synopsis: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.', posterColor: 'from-red-600 to-indigo-900', year: 2023 },
  { id: 'm4', title: 'Everything Everywhere All at Once', genre: ['Action', 'Adventure', 'Comedy'], runtime: '2h 19m', synopsis: 'A middle-aged Chinese immigrant is swept up into an insane adventure in which she alone can save existence by exploring other universes.', posterColor: 'from-purple-600 to-pink-600', year: 2022 },
  { id: 'm5', title: 'The Batman', genre: ['Action', 'Crime', 'Drama'], runtime: '2h 56m', synopsis: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption.', posterColor: 'from-red-900 to-black', year: 2022 },
  { id: 'm6', title: 'Top Gun: Maverick', genre: ['Action', 'Drama'], runtime: '2h 10m', synopsis: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN\'s elite graduates.', posterColor: 'from-blue-700 to-cyan-900', year: 2022 },
  { id: 'm7', title: 'Parasite', genre: ['Drama', 'Thriller'], runtime: '2h 12m', synopsis: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.', posterColor: 'from-emerald-800 to-teal-900', year: 2019 },
  { id: 'm8', title: 'Knives Out', genre: ['Comedy', 'Crime', 'Drama'], runtime: '2h 10m', synopsis: 'A detective investigates the death of a patriarch of an eccentric, combative family.', posterColor: 'from-amber-700 to-yellow-900', year: 2019 },
  { id: 'm9', title: 'Mad Max: Fury Road', genre: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h', synopsis: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.', posterColor: 'from-orange-500 to-red-800', year: 2015 },
  { id: 'm10', title: 'Interstellar', genre: ['Adventure', 'Drama', 'Sci-Fi'], runtime: '2h 49m', synopsis: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', posterColor: 'from-slate-900 to-indigo-950', year: 2014 },
  { id: 'm11', title: 'Get Out', genre: ['Horror', 'Mystery', 'Thriller'], runtime: '1h 44m', synopsis: 'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him reaches a boiling point.', posterColor: 'from-stone-800 to-neutral-900', year: 2017 },
  { id: 'm12', title: 'John Wick: Chapter 4', genre: ['Action', 'Crime', 'Thriller'], runtime: '2h 49m', synopsis: 'John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy.', posterColor: 'from-fuchsia-900 to-purple-900', year: 2023 },
  { id: 'm13', title: 'Arrival', genre: ['Drama', 'Sci-Fi'], runtime: '1h 56m', synopsis: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.', posterColor: 'from-slate-700 to-gray-900', year: 2016 },
  { id: 'm14', title: 'Blade Runner 2049', genre: ['Action', 'Drama', 'Sci-Fi'], runtime: '2h 44m', synopsis: 'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who\'s been missing for thirty years.', posterColor: 'from-orange-600 to-teal-800', year: 2017 },
  { id: 'm15', title: 'A Quiet Place', genre: ['Drama', 'Horror', 'Sci-Fi'], runtime: '1h 30m', synopsis: 'In a post-apocalyptic world, a family is forced to live in silence while hiding from monsters with ultra-sensitive hearing.', posterColor: 'from-red-950 to-black', year: 2018 },
  { id: 'm16', title: 'Hereditary', genre: ['Drama', 'Horror', 'Mystery'], runtime: '2h 7m', synopsis: 'A grieving family is haunted by tragic and disturbing occurrences.', posterColor: 'from-amber-900 to-stone-900', year: 2018 },
  { id: 'm17', title: 'The Grand Budapest Hotel', genre: ['Adventure', 'Comedy', 'Crime'], runtime: '1h 39m', synopsis: 'A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel\'s glorious years.', posterColor: 'from-pink-500 to-rose-700', year: 2014 },
  { id: 'm18', title: 'Whiplash', genre: ['Drama', 'Music'], runtime: '1h 46m', synopsis: 'A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student\'s potential.', posterColor: 'from-amber-600 to-orange-800', year: 2014 },
  { id: 'm19', title: 'La La Land', genre: ['Comedy', 'Drama', 'Music'], runtime: '2h 8m', synopsis: 'While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.', posterColor: 'from-indigo-600 to-purple-800', year: 2016 },
  { id: 'm20', title: 'The Social Network', genre: ['Biography', 'Drama'], runtime: '2h', synopsis: 'As Harvard student Mark Zuckerberg creates the social networking site that would become known as Facebook, he is sued by the twins who claimed he stole their idea.', posterColor: 'from-slate-800 to-emerald-900', year: 2010 },
  { id: 'm21', title: 'Inception', genre: ['Action', 'Adventure', 'Sci-Fi'], runtime: '2h 28m', synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', posterColor: 'from-gray-700 to-slate-900', year: 2010 },
  { id: 'm22', title: 'The Dark Knight', genre: ['Action', 'Crime', 'Drama'], runtime: '2h 32m', synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', posterColor: 'from-slate-800 to-black', year: 2008 },
  { id: 'm23', title: 'Good Will Hunting', genre: ['Drama', 'Romance'], runtime: '2h 6m', synopsis: 'Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.', posterColor: 'from-green-800 to-emerald-900', year: 1997 },
  { id: 'm24', title: 'The Matrix', genre: ['Action', 'Sci-Fi'], runtime: '2h 16m', synopsis: 'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.', posterColor: 'from-green-900 to-black', year: 1999 },
  { id: 'm25', title: 'Spirited Away', genre: ['Animation', 'Adventure', 'Family'], runtime: '2h 5m', synopsis: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.', posterColor: 'from-teal-600 to-cyan-800', year: 2001 },
];

export const getRandomDeck = (size: number = 15): Movie[] => {
  const shuffled = [...mockMovies].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
};
