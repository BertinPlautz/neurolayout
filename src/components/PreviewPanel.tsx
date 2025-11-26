import { useEffect, useRef } from 'react';

interface PreviewPanelProps {
  htmlContent: string;
}

export const PreviewPanel = ({ htmlContent }: PreviewPanelProps) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(htmlContent);
        doc.close();
      }
    }
  }, [htmlContent]);

  const handleDownload = () => {
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const timestamp = new Date().toISOString().slice(0, 10);
    link.download = `ebook-neurolayout-${timestamp}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyHTML = () => {
    navigator.clipboard.writeText(htmlContent).then(() => {
      alert('✅ HTML copiado!');
    }).catch(() => {
      alert('❌ Erro ao copiar');
    });
  };

  console.log('🎯 PreviewPanel renderizado! Botões devem aparecer!');

  return (
    <div 
      className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden"
      style={{height: '700px', display: 'flex', flexDirection: 'column'}}
    >
      {/* Header FIXO - NÃO pode fazer scroll */}
      <div 
        className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white"
        style={{flexShrink: 0, minHeight: '60px'}}
      >
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold">🔥 Preview do Documento</h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleCopyHTML} 
            className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors"
          >
            📋 Copiar HTML
          </button>
          <button 
            onClick={handleDownload} 
            className="px-4 py-1.5 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-medium shadow-lg transition-colors"
          >
            ⬇️ Baixar Ebook
          </button>
        </div>
      </div>

      {/* Preview com scroll */}
      <div 
        className="flex-1 overflow-auto bg-gray-50"
        style={{flexGrow: 1}}
      >
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          title="Preview"
          sandbox="allow-same-origin"
        />
      </div>
    </div>
  );
};
