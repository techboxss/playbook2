'use client';

import { useState, useMemo } from 'react';
import TemplatesList from './TemplatesList';
import TemplateDetail from './TemplateDetail';
import { templates } from '../data/templates';
import { themes } from '../data/themes';

export default function TemplatesView({ themeName }) {
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const theme = themes[themeName];

    const filteredTemplates = useMemo(() => {
        return templates.filter(t => {
            const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 t.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="flex flex-1 overflow-hidden h-full">
            <div className={`flex-1 flex flex-col overflow-hidden bg-slate-50 transition-all duration-300 ${selectedTemplate ? 'mr-0' : 'mr-0'}`}>
                <div className="flex-1 overflow-y-auto px-10 py-8">
                    <TemplatesList 
                        templates={filteredTemplates}
                        onSelect={setSelectedTemplate}
                        selectedId={selectedTemplate?.id}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        theme={theme}
                    />
                </div>
            </div>

            <TemplateDetail 
                template={selectedTemplate} 
                onClose={() => setSelectedTemplate(null)}
                theme={theme}
            />
        </div>
    );
}
