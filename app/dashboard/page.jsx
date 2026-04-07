'use client';

import { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import StatsCards from './components/StatsCards';
import ContractsGrid from './components/ContractsGrid';
import ContractDetail from './components/ContractDetail';
import TemplatesView from './components/TemplatesView';
import PlaybookLibraryTable from './components/PlaybookLibraryTable';
import PlaybookDetail from './components/PlaybookDetail';
import BookDemoModal from './components/BookDemoModal';
import ProductTourModal from './components/ProductTourModal';
import SettingsModal from './components/SettingsModal';
import UploadModal from './components/UploadModal';
import { contracts } from './data/contracts';

export default function DashboardPage() {
    const [selectedContract, setSelectedContract] = useState(null);
    const [selectedPlaybook, setSelectedPlaybook] = useState(null);
    const [activeNav, setActiveNav] = useState('Dashboard');
    const [themeName, setThemeName] = useState('indigo');
    const [showDemoModal, setShowDemoModal] = useState(false);
    const [showProductTourModal, setShowProductTourModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const fileInputRef = useRef(null);

    const triggerUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            console.log('Global Uploaded:', file.name);
        }
    };

    const handleSelectContract = (contract) => {
        setSelectedContract(contract);
        setSelectedPlaybook(null);
    };

    const handleSelectPlaybook = (playbook) => {
        setSelectedPlaybook(playbook);
        setSelectedContract(null);
        setShowUploadModal(false);
    };

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
            <Sidebar
                activeNav={activeNav}
                setActiveNav={setActiveNav}
                themeName={themeName}
                setThemeName={setThemeName}
                onContactClick={() => setShowDemoModal(true)}
                onProductTourClick={() => setShowProductTourModal(true)}
                onSettingsClick={() => setShowSettingsModal(true)}
                onUploadClick={triggerUpload}
            />

            <div className="flex flex-1 overflow-hidden">
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Header activeNav={activeNav} themeName={themeName} />

                    {activeNav === 'Templates' ? (
                        <TemplatesView themeName={themeName} />
                    ) : (
                        <div className="flex-1 overflow-y-auto w-full pb-10">
                            <HeroBanner
                                themeName={themeName}
                                onUploadClick={triggerUpload}
                                onTemplateClick={() => setActiveNav('Templates')}
                            />
                            <StatsCards themeName={themeName} />
                            <ContractsGrid
                                onSelect={handleSelectContract}
                                selectedId={selectedContract?.id}
                                themeName={themeName}
                            />

                            {/* AI Playbook Library (Replacing old table) */}
                            <PlaybookLibraryTable
                                onSelect={handleSelectPlaybook}
                                selectedId={selectedPlaybook?.id}
                                themeName={themeName}
                            />
                        </div>
                    )}
                </div>

                {/* Adaptive Sidebar */}
                {activeNav !== 'Templates' && (
                    <>
                        {selectedContract && (
                            <ContractDetail
                                contract={selectedContract}
                                onClose={() => setSelectedContract(null)}
                            />
                        )}
                        {selectedPlaybook && (
                            <PlaybookDetail
                                playbook={selectedPlaybook}
                                onClose={() => setSelectedPlaybook(null)}
                            />
                        )}
                    </>
                )}
            </div>

            {/* Modals */}
            <BookDemoModal
                isOpen={showDemoModal}
                onClose={() => setShowDemoModal(false)}
            />

            <ProductTourModal
                isOpen={showProductTourModal}
                onClose={() => setShowProductTourModal(false)}
            />

            <SettingsModal
                isOpen={showSettingsModal}
                onClose={() => setShowSettingsModal(false)}
            />

            <UploadModal
                isOpen={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                onSelect={handleSelectPlaybook}
            />

            {/* Hidden System File Input */}
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
            />
        </div>
    );
}




