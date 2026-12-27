async function loadSupabaseContent() {
  try {
    const { data, error } = await window.supabaseClient
      .from('site_content')
      .select('content')
      .eq('id', 'main')
      .single();

    if (error) throw error;

    window.websiteContent = data.content;

    console.log('Website content loaded from Supabase:', data.content);

    return data.content;

  } catch (error) {
    console.error('Content loading failed:', error.message);
    return null;
  }
}

document.addEventListener('DOMContentLoaded', loadSupabaseContent);