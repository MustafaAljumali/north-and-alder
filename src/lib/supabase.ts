import { createClient } from '@supabase/supabase-js';
import { QuoteFormData, BookingFormData } from '../types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local persistent store fallback when Supabase is not configured
class LocalStorageDatabase {
  private getQuotes(): QuoteFormData[] {
    try {
      const data = localStorage.getItem('north_alder_quotes');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private getBookings(): BookingFormData[] {
    try {
      const data = localStorage.getItem('north_alder_bookings');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  async saveQuote(quote: QuoteFormData): Promise<{ success: boolean; id: string }> {
    const quotes = this.getQuotes();
    const id = 'quote_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    const newRecord = { ...quote, id, created_at: new Date().toISOString() };
    quotes.push(newRecord);
    try {
      localStorage.setItem('north_alder_quotes', JSON.stringify(quotes));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
    return { success: true, id };
  }

  async saveBooking(booking: BookingFormData): Promise<{ success: boolean; id: string }> {
    const bookings = this.getBookings();
    const id = 'book_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    const newRecord = { ...booking, id, created_at: new Date().toISOString() };
    bookings.push(newRecord);
    try {
      localStorage.setItem('north_alder_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
    return { success: true, id };
  }
}

export const localDb = new LocalStorageDatabase();

export async function submitQuoteRequest(data: QuoteFormData) {
  if (supabase) {
    const { data: result, error } = await supabase
      .from('quote_requests')
      .insert([
        {
          service_types: data.serviceTypes,
          budget_range: data.budgetRange,
          timeline: data.timeline,
          property_type: data.propertyType,
          city: data.city,
          state_province: data.stateOrProvince,
          postal_code: data.postalCode,
          full_name: data.fullName,
          email: data.email,
          phone: data.phone,
          preferred_contact: data.preferredContact,
          project_details: data.projectDetails,
          created_at: new Date().toISOString(),
        }
      ])
      .select();

    if (error) {
      console.error('Supabase quote submission error:', error);
      // Fallback to local storage if database table fails or permissions error
      return await localDb.saveQuote(data);
    }
    return { success: true, id: result?.[0]?.id || 'sb_' + Date.now() };
  } else {
    // API Route POST or Local DB
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        const json = await response.json();
        return json;
      }
    } catch (err) {
      console.warn('Server endpoint fetch failed, saving locally', err);
    }
    return await localDb.saveQuote(data);
  }
}

export async function submitConsultationBooking(data: BookingFormData) {
  if (supabase) {
    const { data: result, error } = await supabase
      .from('consultation_bookings')
      .insert([
        {
          consultation_type: data.consultationType,
          booking_date: data.bookingDate,
          booking_time: data.bookingTime,
          full_name: data.fullName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          service_interest: data.serviceInterest,
          notes: data.notes || '',
          created_at: new Date().toISOString(),
        }
      ])
      .select();

    if (error) {
      console.error('Supabase booking submission error:', error);
      return await localDb.saveBooking(data);
    }
    return { success: true, id: result?.[0]?.id || 'sb_book_' + Date.now() };
  } else {
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        const json = await response.json();
        return json;
      }
    } catch (err) {
      console.warn('Server endpoint fetch failed, saving locally', err);
    }
    return await localDb.saveBooking(data);
  }
}
