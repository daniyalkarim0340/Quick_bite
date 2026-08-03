import React, { useCallback, useEffect, useState } from 'react';
import { Partneradmin } from '../../api/adminapis/partnerapi';
import { 
  Trash2, Mail, Phone, Search, 
  Eye, ShieldCheck 
} from 'lucide-react';
import Button from "../../Components/UI/Button";
import { AdminRowSkeleton } from "../../Components/reactkeleton";
import Autocomplete from "../../Components/shared/Autocomplete";
import OverflowMenu from "../../Components/UI/admin/OverflowMenu";
import {
  DetailBox,
  DeletePartnerModal,
  PartnerDetailsModal
} from "../pagescomponents/admin/PartnerAdmin";

const PartnerAdminPage = () => {
    const [partners, setPartners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [deleteId, setDeleteId] = useState(null);
    const [selectedPartner, setSelectedPartner] = useState(null);
    const [notification, setNotification] = useState(null);
    const [deleting, setDeleting] = useState(false);
    
    


    // const [deleteitem, setDeleteitem] = useState({
    //     deleteid: null,
    //     deleting: false,
    // });

    const showNotification = (msg, type) => {
        setNotification({ msg, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const fetchPartners = useCallback(async () => {
        try {
            setLoading(true);
            const response = await Partneradmin.Getallparnter();
            const actualData = Array.isArray(response) 
                ? response 
                : (response?.partners || response?.data || []);
            setPartners(actualData);
        } catch (err) {
            console.error("Failed to load partners", err);
            showNotification("Failed to establish connection to partners database.", "error");
            setPartners([]); 
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPartners();
    }, [fetchPartners]);

    const filteredPartners = Array.isArray(partners) 
        ? partners.filter(p => 
            p.businessName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.contactName?.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : [];

    const confirmDelete = async () => {
        setDeleting(true);
        try {
            await Partneradmin.DeletePartner(deleteId);
            setPartners(prev => prev.filter(p => p._id !== deleteId));
            setDeleting(false);
            setDeleteId(null);
            showNotification("Partner record deleted successfully.", "success");
        } catch {
            setDeleting(false);
            setDeleteId(null);
            showNotification("Error deleting partner record.", "error");
        }
    };



    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Partner Administration</h1>
                        <p className="text-gray-500 mt-1">Manage enterprise partnerships and business nodes.</p>
                    </div>

                    <Autocomplete
                        icon={Search}
                        placeholder="Search business or contact..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onSelect={(item) => setSearchTerm(item.label)}
                        getSuggestions={async (q) =>
                          partners
                            .filter(
                              (p) =>
                                p.businessName?.toLowerCase().includes(q.toLowerCase()) ||
                                p.contactName?.toLowerCase().includes(q.toLowerCase()),
                            )
                            .slice(0, 8)
                            .map((p) => ({
                              id: p._id,
                              label: p.businessName || p.contactName,
                            }))
                        }
                        className="w-full md:w-96"
                        inputClassName="bg-white border-gray-200"
                    />
                </div>

                {/* Notification Toast */}
                {notification && (
                    <div className={`fixed top-6 right-6 z-[100] px-6 py-3 rounded-xl shadow-2xl text-white font-bold animate-in fade-in slide-in-from-top-4 duration-300 ${
                        notification.type === 'error' ? 'bg-red-600' : 'bg-green-600'
                    }`}>
                        {notification.msg}
                    </div>
                )}

                {/* Main Table Container */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Business</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Contact Details</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <AdminRowSkeleton cols={4} count={5} />
                                ) : filteredPartners.length > 0 ? (
                                    filteredPartners.map((partner) => (
                                        <tr key={partner._id} className="hover:bg-blue-50/40 transition-colors group">
                                            <td className="px-6 py-5">
                                                <div className="font-bold text-gray-900 text-lg">{partner.businessName}</div>
                                                <div className="text-xs text-gray-400 mt-1 flex items-center gap-1 uppercase font-semibold">
                                                    <ShieldCheck size={12} className="text-blue-500" /> ID: {partner._id.slice(-8)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                                                    <Mail size={14} className="text-gray-400" /> {partner.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                                    <Phone size={14} className="text-gray-400" /> {partner.phone}
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 uppercase tracking-tighter border border-green-200">
                                                    Verified Node
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center justify-center">
                                                    <OverflowMenu
                                                        align="left"
                                                        actions={[
                                                            { label: "View",   icon: Eye,    onClick: () => setSelectedPartner(partner), color: "text-blue-600" },
                                                            { label: "Delete", icon: Trash2, onClick: () => setDeleteId(partner._id),   danger: true, separator: true },
                                                        ]}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-gray-400 italic font-medium">
                                            No partners found matching your search criteria.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* View Details MODAL */}
            <PartnerDetailsModal
                partner={selectedPartner}
                onClose={() => setSelectedPartner(null)}
            />

            {/* Delete Confirmation Modal */}
            <DeletePartnerModal
                isOpen={!!deleteId}
                deleting={deleting}
                onCancel={() => setDeleteId(null)}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default PartnerAdminPage;