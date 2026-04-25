'use client';

import React, { useState } from 'react';
import { Movie } from '../data/movies';

interface DeckBuilderProps {
  onSave: (deck: Movie[]) => void;
  onCancel: () => void;
}

export default function DeckBuilder({ onSave, onCancel }: DeckBuilderProps) {
  const [customDeck, setCustomDeck] = useState<Movie[]>([]);
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [runtime, setRuntime] = useState('');
  const [genre, setGenre] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [posterFileUrl, setPosterFileUrl] = useState<string | null>(null);
  
  // Available gradients to rotate through for custom movies
  const gradients = [
    'from-orange-900 to-amber-700',
    'from-purple-900 to-indigo-900',
    'from-emerald-900 to-teal-900',
    'from-red-900 to-rose-900',
    'from-slate-800 to-zinc-900',
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      setPosterFileUrl(objectUrl);
    }
  };

  const handleAddMovie = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie: Movie = {
      id: `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: title.trim(),
      year: parseInt(year) || new Date().getFullYear(),
      runtime: runtime.trim() || '2h',
      genre: genre ? genre.split(',').map(g => g.trim()) : ['Custom'],
      synopsis: synopsis.trim() || 'A custom movie added by the host.',
      posterColor: gradients[customDeck.length % gradients.length],
      posterUrl: posterFileUrl || undefined,
    };

    setCustomDeck(prev => [...prev, newMovie]);
    
    // Reset form
    setTitle('');
    setYear('');
    setRuntime('');
    setGenre('');
    setSynopsis('');
    setPosterFileUrl(null);
  };

  const handleRemoveMovie = (id: string) => {
    setCustomDeck(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-surface border border-gold/30 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-[0_0_50px_rgba(212,175,55,0.15)] animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-gold/20 flex justify-between items-center bg-[#0B0B0B]">
          <div>
            <h2 className="text-3xl font-serif font-black text-foreground-strong tracking-wide">Custom Deck Builder</h2>
            <p className="text-xs font-semibold tracking-widest text-gold/80 uppercase mt-1">Curate Your Experience</p>
          </div>
          <button 
            onClick={onCancel}
            className="w-10 h-10 rounded-full border border-surface-light flex items-center justify-center text-foreground hover:bg-surface-light transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-8">
          
          {/* Form */}
          <div className="flex-1 space-y-6">
            <h3 className="text-xl font-serif text-gold font-semibold border-b border-gold/20 pb-2">Add a Movie</h3>
            <form onSubmit={handleAddMovie} className="space-y-4">
              <div>
                <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Title *</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-background border border-gold/20 rounded p-3 text-foreground-strong focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/60 transition-all"
                  placeholder="e.g. Inception"
                  required
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Year</label>
                  <input 
                    type="number" 
                    value={year} 
                    onChange={e => setYear(e.target.value)}
                    className="w-full bg-background border border-gold/20 rounded p-3 text-foreground-strong focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/60 transition-all"
                    placeholder="e.g. 2010"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Runtime</label>
                  <input 
                    type="text" 
                    value={runtime} 
                    onChange={e => setRuntime(e.target.value)}
                    className="w-full bg-background border border-gold/20 rounded p-3 text-foreground-strong focus:outline-none focus:border-gold/60 transition-all"
                    placeholder="e.g. 2h 28m"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Genres (comma separated)</label>
                <input 
                  type="text" 
                  value={genre} 
                  onChange={e => setGenre(e.target.value)}
                  className="w-full bg-background border border-gold/20 rounded p-3 text-foreground-strong focus:outline-none focus:border-gold/60 transition-all"
                  placeholder="e.g. Sci-Fi, Action, Thriller"
                />
              </div>
              
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Poster Image (Optional)</label>
                  <label className="w-full bg-background border border-gold/20 border-dashed rounded p-3 text-foreground-strong hover:bg-gold/5 transition-all flex items-center justify-center cursor-pointer">
                    <span className="text-xs font-semibold tracking-widest uppercase text-gold/80">
                      {posterFileUrl ? 'Change Image' : 'Upload Image'}
                    </span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {posterFileUrl && (
                  <div className="w-12 h-12 rounded border border-gold/40 overflow-hidden flex-shrink-0 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={posterFileUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase font-bold text-foreground mb-1">Synopsis</label>
                <textarea 
                  value={synopsis} 
                  onChange={e => setSynopsis(e.target.value)}
                  className="w-full bg-background border border-gold/20 rounded p-3 text-foreground-strong focus:outline-none focus:border-gold/60 transition-all min-h-[100px] resize-none"
                  placeholder="Brief description..."
                />
              </div>
              <button 
                type="submit"
                disabled={!title.trim()}
                className="w-full py-4 bg-surface-light border border-gold/30 text-gold font-bold tracking-widest uppercase text-xs rounded hover:bg-gold hover:text-background transition-colors disabled:opacity-50 disabled:hover:bg-surface-light disabled:hover:text-gold"
              >
                Add Movie to Deck
              </button>
            </form>
          </div>

          {/* List */}
          <div className="flex-1 flex flex-col border-l border-gold/10 pl-0 md:pl-8">
            <div className="flex items-center justify-between border-b border-gold/20 pb-2 mb-4">
              <h3 className="text-xl font-serif text-foreground-strong font-semibold">Current Deck</h3>
              <span className="text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">{customDeck.length} Movies</span>
            </div>
            
            {customDeck.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-foreground/50 border-2 border-dashed border-gold/10 rounded-xl p-8 text-center">
                <svg className="w-12 h-12 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <p className="text-sm font-light">Your custom deck is empty.</p>
                <p className="text-xs mt-1">Add movies using the form.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                {customDeck.map((movie) => (
                  <div key={movie.id} className={`p-4 rounded border border-gold/10 bg-gradient-to-r ${movie.posterColor} bg-opacity-10 relative group overflow-hidden`}>
                    {movie.posterUrl ? (
                      <div className="absolute inset-0 z-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={movie.posterUrl} alt="" className="w-full h-full object-cover opacity-30" />
                        <div className="absolute inset-0 bg-[#0B0B0B]/70" />
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-[#0B0B0B]/80 rounded pointer-events-none"></div>
                    )}
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <h4 className="font-serif font-bold text-lg text-foreground-strong leading-tight">{movie.title}</h4>
                        <p className="text-xs text-gold/80 font-semibold tracking-widest mt-1">{movie.year} &bull; {movie.runtime}</p>
                      </div>
                      <button 
                        onClick={() => handleRemoveMovie(movie.id)}
                        className="text-red-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-background/50 rounded"
                        title="Remove"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gold/20 bg-[#0B0B0B] flex justify-end gap-4">
          <button 
            onClick={onCancel}
            className="px-6 py-3 text-xs font-bold tracking-widest uppercase text-foreground hover:text-foreground-strong transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onSave(customDeck)}
            disabled={customDeck.length === 0}
            className="px-8 py-3 bg-gold text-[#0B0B0B] text-xs font-bold tracking-widest uppercase rounded hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:hover:bg-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Save Deck & Play
          </button>
        </div>
      </div>
    </div>
  );
}
