import React, { useState, useEffect, useRef } from 'react';
import { 
  Layout, FileText, Wand2, Type, Box, Upload, Grid3x3, 
  ZoomIn, ZoomOut, Undo2, Redo2, Download, Layers, 
  MapPin, Bold, Italic, Underline, AlignLeft, AlignCenter, 
  AlignRight, List, ChevronDown
} from 'lucide-react';

export default function DesignTool() {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState('lawn-signs');
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  useEffect(() => {
    // Load Fabric.js from CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js';
    script.async = true;
    script.onload = () => {
      initCanvas();
    };
    document.body.appendChild(script);

    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
      }
    };
  }, []);

  const initCanvas = () => {
    if (!canvasRef.current || !window.fabric) return;

    const canvas = new window.fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 667,
      backgroundColor: '#ffffff'
    });

    fabricCanvasRef.current = canvas;
    setIsCanvasReady(true);
    
    // Create the lawn sign design
    createLawnSignDesign(canvas);
  };

  const createLawnSignDesign = (canvas) => {
    // Top green header with "LANDSCAPING"
    const headerBg = new window.fabric.Rect({
      left: 0,
      top: 0,
      width: 800,
      height: 120,
      fill: '#2d6a4f',
      selectable: false
    });

    const headerText = new window.fabric.Text('LANDSCAPING', {
      left: 400,
      top: 60,
      fontSize: 65,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: '#ffffff',
      originX: 'center',
      originY: 'center',
      letterSpacing: 100
    });

    // Person with lawn mower SVG path
    const personHead = new window.fabric.Circle({
      left: 150,
      top: 250,
      radius: 30,
      fill: '#2d6a4f'
    });

    const personBody = new window.fabric.Path('M 150 280 Q 140 300, 130 330 L 135 335 L 165 320 L 190 340 L 200 330 L 175 305 Z', {
      fill: '#2d6a4f',
      top: 0,
      left: 0
    });

    const mowerBody = new window.fabric.Rect({
      left: 185,
      top: 330,
      width: 70,
      height: 40,
      fill: '#2d6a4f'
    });

    const mowerWheel1 = new window.fabric.Circle({
      left: 195,
      top: 365,
      radius: 15,
      fill: '#444444'
    });

    const mowerWheel2 = new window.fabric.Circle({
      left: 235,
      top: 365,
      radius: 15,
      fill: '#444444'
    });

    // Service text items
    const service1 = new window.fabric.Text('BRUSH REMOVAL', {
      left: 550,
      top: 250,
      fontSize: 48,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: '#2d6a4f',
      originX: 'center'
    });

    const service2 = new window.fabric.Text('TREE TRIMMING', {
      left: 550,
      top: 320,
      fontSize: 48,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: '#2d6a4f',
      originX: 'center'
    });

    const service3 = new window.fabric.Text('LAWN MOWING', {
      left: 550,
      top: 390,
      fontSize: 48,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: '#2d6a4f',
      originX: 'center'
    });

    // Bottom green footer with phone number
    const footerBg = new window.fabric.Rect({
      left: 0,
      top: 547,
      width: 800,
      height: 120,
      fill: '#2d6a4f',
      selectable: false
    });

    const phoneText = new window.fabric.Text('1-999-999-9999', {
      left: 400,
      top: 607,
      fontSize: 70,
      fontFamily: 'Arial',
      fontWeight: 'bold',
      fill: '#ffffff',
      originX: 'center',
      originY: 'center',
      letterSpacing: 50
    });

    // Add all objects to canvas
    canvas.add(
      headerBg,
      headerText,
      personHead,
      personBody,
      mowerBody,
      mowerWheel1,
      mowerWheel2,
      service1,
      service2,
      service3,
      footerBg,
      phoneText
    );

    canvas.renderAll();
  };

  const addText = () => {
    if (!fabricCanvasRef.current) return;
    
    const text = new window.fabric.IText('Click to edit', {
      left: 100,
      top: 100,
      fontSize: 40,
      fontFamily: 'Arial',
      fill: '#000000'
    });
    
    fabricCanvasRef.current.add(text);
    fabricCanvasRef.current.setActiveObject(text);
    fabricCanvasRef.current.renderAll();
  };

  const addShape = (type) => {
    if (!fabricCanvasRef.current) return;
    
    let shape;
    switch(type) {
      case 'rect':
        shape = new window.fabric.Rect({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: '#4CAF50'
        });
        break;
      case 'circle':
        shape = new window.fabric.Circle({
          left: 100,
          top: 100,
          radius: 50,
          fill: '#2196F3'
        });
        break;
      case 'triangle':
        shape = new window.fabric.Triangle({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: '#FF9800'
        });
        break;
    }
    
    if (shape) {
      fabricCanvasRef.current.add(shape);
      fabricCanvasRef.current.setActiveObject(shape);
      fabricCanvasRef.current.renderAll();
    }
  };

  const deleteSelected = () => {
    if (!fabricCanvasRef.current) return;
    
    const activeObjects = fabricCanvasRef.current.getActiveObjects();
    if (activeObjects.length) {
      activeObjects.forEach(obj => {
        fabricCanvasRef.current.remove(obj);
      });
      fabricCanvasRef.current.discardActiveObject();
      fabricCanvasRef.current.renderAll();
    }
  };

  const downloadCanvas = () => {
    if (!fabricCanvasRef.current) return;
    
    const dataURL = fabricCanvasRef.current.toDataURL({
      format: 'png',
      quality: 1
    });
    
    const link = document.createElement('a');
    link.download = 'design.png';
    link.href = dataURL;
    link.click();
  };

  const templates = [
    { id: 'lawn-signs', name: 'Lawn Signs', icon: '🪧' },
    { id: 'roofing', name: 'Roofing (24 x 20 inch)', icon: '🏠' },
    { id: 'plumbing', name: 'Plumbing (24 x 20 inch)', icon: '🔧' },
    { id: 'painting', name: 'Painting (24 x 20 inch)', icon: '🎨' },
    { id: 'lawn-care', name: 'Lawn Care (24 x 20 inch)', icon: '🌱' },
    { id: 'election', name: 'Election (24 x 20 inch)', icon: '🗳️' },
    { id: 'movers', name: 'Movers (24 x 20) inch', icon: '📦' },
    { id: 'calendars', name: 'Calendars 11.81 X 23.62', icon: '📅' },
    { id: 'postcard', name: 'Post Card - 5.8 x 4.1', icon: '✉️' },
    { id: 'business-card-small', name: 'Business Card 3.5" x 2"', icon: '💼' },
    { id: 'business-card-large', name: 'Business Card 4.5" x 2.75"', icon: '💼' },
    { id: 'yard-sign', name: 'Yard Sign (24 x 20 inch)', icon: '📍' }
  ];

  const textStyles = [
    { name: 'Adventure', style: 'cursive' },
    { name: 'Congratulations!', style: 'cursive' },
    { name: 'MARKETING PROPOSAL', style: 'sans-serif' },
    { name: 'OPERATIONS MANAGER', style: 'sans-serif' },
    { name: 'SALE', style: 'impact' },
    { name: 'MINIMALISM', style: 'sans-serif' },
    { name: 'Just Forever', style: 'cursive' },
    { name: "You're Invited", style: 'serif' }
  ];

  const colors = [
    '#FFFFFF', '#6366F1', '#FB923C', '#4ADE80', '#FBBF24', '#C084FC', '#DC2626',
    '#F59E0B', '#FDE047', '#78350F', '#D9F99D', '#365314', '#60A5FA', '#67E8F9', '#000000'
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">U</span>
            </div>
            <span className="font-bold text-xl">UseToPrint</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col">
          <NavItem 
            icon={<Layout size={20} />} 
            label="Templates" 
            active={activeTab === 'templates'}
            onClick={() => setActiveTab('templates')}
          />
          <NavItem 
            icon={<Wand2 size={20} />} 
            label="Quick Edit" 
            active={activeTab === 'quick-edit'}
            onClick={() => setActiveTab('quick-edit')}
          />
          <NavItem 
            icon={<Type size={20} />} 
            label="Text" 
            active={activeTab === 'text'}
            onClick={() => setActiveTab('text')}
          />
          <NavItem 
            icon={<Box size={20} />} 
            label="Elements" 
            active={activeTab === 'elements'}
            onClick={() => setActiveTab('elements')}
          />
          <NavItem 
            icon={<Upload size={20} />} 
            label="Uploads" 
            active={activeTab === 'uploads'}
            onClick={() => setActiveTab('uploads')}
          />
          <NavItem 
            icon={<Grid3x3 size={20} />} 
            label="Background" 
            active={activeTab === 'background'}
            onClick={() => setActiveTab('background')}
          />
        </div>

        {/* Content Panel */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'templates' && (
            <div>
              <select 
                className="w-full p-2 border border-gray-300 rounded mb-4"
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
              >
                {templates.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
              <div className="space-y-2">
                {templates.map(template => (
                  <div 
                    key={template.id}
                    className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded cursor-pointer"
                  >
                    <span className="text-2xl">{template.icon}</span>
                    <span className="text-sm">{template.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quick-edit' && (
            <div className="space-y-4">
              <h3 className="font-semibold mb-2">Quick Edit Text</h3>
              <textarea 
                className="w-full p-2 border border-gray-300 rounded h-24"
                placeholder="LANDSCAPING"
                defaultValue="LANDSCAPING"
              />
              <textarea 
                className="w-full p-2 border border-gray-300 rounded h-24"
                placeholder="BRUSH REMOVAL"
                defaultValue="BRUSH REMOVAL"
              />
              <textarea 
                className="w-full p-2 border border-gray-300 rounded h-24"
                placeholder="TREE TRIMMING"
                defaultValue="TREE TRIMMING"
              />
            </div>
          )}

          {activeTab === 'text' && (
            <div>
              <button 
                onClick={addText}
                className="w-full bg-gray-800 text-white py-2 px-4 rounded mb-2 hover:bg-gray-700"
              >
                Add Text
              </button>
              <button className="w-full bg-gray-700 text-white py-2 px-4 rounded mb-2 hover:bg-gray-600">
                Create header
              </button>
              <button className="w-full bg-gray-600 text-white py-2 px-4 rounded mb-4 hover:bg-gray-500">
                Create subheader
              </button>
              <div className="mt-6 space-y-3">
                {textStyles.map((style, i) => (
                  <div 
                    key={i} 
                    className="cursor-pointer hover:bg-gray-50 p-2 rounded"
                    style={{ fontFamily: style.style }}
                  >
                    {style.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'elements' && (
            <div>
              <h3 className="font-semibold mb-4">Add Shapes</h3>
              <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => addShape('rect')}
                  className="aspect-square bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                >
                  <div className="w-12 h-12 bg-green-600"></div>
                </button>
                <button 
                  onClick={() => addShape('circle')}
                  className="aspect-square bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-full"></div>
                </button>
                <button 
                  onClick={() => addShape('triangle')}
                  className="aspect-square bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                >
                  <div className="w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[50px] border-b-orange-600"></div>
                </button>
              </div>
              <button 
                onClick={deleteSelected}
                className="w-full mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Delete Selected
              </button>
            </div>
          )}

          {activeTab === 'uploads' && (
            <div className="text-center py-8">
              <p className="mb-4 text-gray-600">Do you want to upload your own images?</p>
              <button className="bg-gray-800 text-white py-2 px-6 rounded flex items-center justify-center gap-2 mx-auto hover:bg-gray-700">
                <Upload size={16} />
                Upload Image
              </button>
            </div>
          )}

          {activeTab === 'background' && (
            <div>
              <h3 className="font-semibold mb-3">Solid Colors</h3>
              <div className="grid grid-cols-7 gap-2">
                {colors.map((color, i) => (
                  <button
                    key={i}
                    className="aspect-square rounded border-2 border-gray-300 hover:border-gray-600"
                    style={{ backgroundColor: color }}
                    onClick={() => {
                      if (fabricCanvasRef.current) {
                        fabricCanvasRef.current.backgroundColor = color;
                        fabricCanvasRef.current.renderAll();
                      }
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 p-3 flex items-center gap-2">
          <select className="px-3 py-1.5 border border-gray-300 rounded">
            <option>Roboto</option>
            <option>Arial</option>
            <option>Times New Roman</option>
          </select>
          <select className="px-3 py-1.5 border border-gray-300 rounded w-20">
            <option>73</option>
            <option>48</option>
            <option>36</option>
            <option>24</option>
          </select>
          <div className="flex gap-1 border-l pl-2">
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <Bold size={18} />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <Italic size={18} />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <Underline size={18} />
            </button>
          </div>
          <div className="flex gap-1 border-l pl-2">
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <AlignLeft size={18} />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <AlignCenter size={18} />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded">
              <AlignRight size={18} />
            </button>
          </div>
          <button className="px-3 py-1.5 border border-gray-300 rounded flex items-center gap-1">
            <Layers size={18} />
            Layers
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded">
              <ZoomIn size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <ZoomOut size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <Undo2 size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <Redo2 size={20} />
            </button>
            <button 
              onClick={downloadCanvas}
              className="bg-gray-800 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-700"
            >
              <Download size={18} />
              Download
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-gray-200 p-8 overflow-auto flex items-center justify-center">
          <div className="bg-white shadow-2xl">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
        active ? 'bg-gray-800 text-white hover:bg-gray-800' : ''
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}