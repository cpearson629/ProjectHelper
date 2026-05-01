import SwiftUI

struct ProjectDetailView: View {
    @Environment(ProjectStore.self) private var store
    let index: Int

    var body: some View {
        @Bindable var store = store

        TabView {
            NotesTabView(project: $store.projects[index])
                .onChange(of: store.projects[index].notes) { store.save() }
                .onChange(of: store.projects[index].images) { store.save() }
                .tabItem { Label("Notes", systemImage: "note.text") }

            StepsTabView(project: $store.projects[index])
                .onChange(of: store.projects[index].steps) { store.save() }
                .tabItem { Label("Steps", systemImage: "list.number") }
        }
        .navigationTitle(store.projects[index].name)
        .navigationBarTitleDisplayMode(.inline)
    }
}
