
import React, { useState } from 'react';
import { editImageWithGemini } from '../services/geminiService';

const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!originalImage || !prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await editImageWithGemini(originalImage, prompt);
      setEditedImage(result);
    } catch (err) {
      console.error(err);
      setError("Error al editar la imagen. Por favor, intenta de nuevo con un prompt diferente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass rounded-xl overflow-hidden">
      <div className="flex items-center gap-3 p-4 border-b border-slate-700 bg-slate-800/50">
        <div className="p-2 bg-purple-600/20 rounded-lg text-purple-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold">Mini Gemini Image Editor</h2>
          <p className="text-xs text-slate-400">Edita tus fotos usando lenguaje natural</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Original View */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Original</h3>
            <div className="relative aspect-square rounded-xl border-2 border-dashed border-slate-700 bg-slate-900 flex items-center justify-center overflow-hidden group">
              {originalImage ? (
                <img src={originalImage} alt="Original" className="w-full h-full object-contain" />
              ) : (
                <div className="text-center p-4">
                  <svg className="mx-auto h-12 w-12 text-slate-600" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="mt-2 text-sm text-slate-500">Haz clic para subir imagen</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>

          {/* Edited View */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Resultado</h3>
            <div className="aspect-square rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center overflow-hidden">
              {isLoading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-sm text-slate-400 animate-pulse text-center px-4">
                    Estamos editando tu imagen... Esto puede tardar unos segundos.
                  </p>
                </div>
              ) : editedImage ? (
                <img src={editedImage} alt="Edited" className="w-full h-full object-contain" />
              ) : (
                <p className="text-sm text-slate-600 text-center px-4">
                  Sube una imagen y describe los cambios para ver el resultado aquí.
                </p>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              ¿Qué quieres cambiar?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ej: 'Añade un filtro retro', 'Quita a la persona del fondo', 'Haz que parezca que es de noche'..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-100 min-h-[100px] transition-all resize-none"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {['Filtro retro', 'Efecto de noche', 'Quitar fondo', 'Añadir nubes', 'Estilo óleo'].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setPrompt(suggestion)}
                className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-full text-slate-300 transition-colors"
              >
                + {suggestion}
              </button>
            ))}
          </div>

          <button
            onClick={handleEdit}
            disabled={!originalImage || !prompt.trim() || isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.01] disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
          >
            {isLoading ? (
               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            )}
            Generar Edición Mágica
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
